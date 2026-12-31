import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  loginApi,
  logoutApi,
  logoutAllApi,
  changePasswordApi,
} from "../../services/authService";

import { refreshSession } from "../../services/api";

import { setAccessToken, clearAccessToken } from "../../utils/tokenManager";

import { ROLE_CONFIG, ROLE_VALUES } from "../../constants/roles";

export const validateUser = (user) => {
  if (!user?.id || !ROLE_VALUES.includes(user.role)) {
    throw new Error("Invalid user or role");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
  };
};

export const dashboardPath = (role) => {
  const config = ROLE_CONFIG[role];

  return config ? `/${config.prefix}/dashboard` : "/login";
};

const getErrorMessage = (error) => {
  return (
    error.response?.data?.message || error.message || "Something went wrong"
  );
};

// LOGIN

export const login = createAsyncThunk(
  "auth/login",

  async (credentials, { rejectWithValue }) => {
    try {
      const response = await loginApi(credentials);

      const { accessToken, user } = response.data.data;

      const validUser = validateUser(user);

      if (!accessToken) {
        throw new Error("Access token is missing");
      }

      setAccessToken(accessToken);

      return validUser;
    } catch (error) {
      clearAccessToken();

      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// RESTORE SESSION

export const restoreSession = createAsyncThunk(
  "auth/restoreSession",

  async (_, { rejectWithValue }) => {
    try {
      const data = await refreshSession();

      return validateUser(data.user);
    } catch (error) {
      clearAccessToken();

      return rejectWithValue(getErrorMessage(error));
    }
  },

  {
    condition: (_, { getState }) => {
      return getState().auth.status === "idle";
    },
  },
);

// LOGOUT

export const logout = createAsyncThunk(
  "auth/logout",

  async (_, { rejectWithValue }) => {
    try {
      await logoutApi();

      clearAccessToken();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// LOGOUT ALL DEVICES

export const logoutAll = createAsyncThunk(
  "auth/logoutAll",

  async (_, { rejectWithValue }) => {
    try {
      await logoutAllApi();

      clearAccessToken();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// CHANGE PASSWORD

export const changePassword = createAsyncThunk(
  "auth/changePassword",

  async (data, { rejectWithValue }) => {
    try {
      const response = await changePasswordApi(data);

      clearAccessToken();

      return response.data.message;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const initialState = {
  user: null,

  status: "idle",

  loading: false,

  error: null,
};

const resetSession = (state) => {
  state.user = null;
  state.status = "unauthenticated";
  state.loading = false;
  state.error = null;
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    sessionExpired: (state) => {
      resetSession(state);
    },

    sessionRefreshed: (state, action) => {
      state.user = action.payload;
      state.status = "authenticated";
      state.error = null;
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.status = "authenticated";
      })

      .addCase(login.rejected, (state, action) => {
        resetSession(state);
        state.error = action.payload;
      })

      // Restore session
      .addCase(restoreSession.pending, (state) => {
        state.status = "restoring";
        state.error = null;
      })

      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
      })

      .addCase(restoreSession.rejected, (state) => {
        resetSession(state);
      })

      // Logout
      .addCase(logout.fulfilled, (state) => {
        resetSession(state);
      })

      .addCase(logout.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Logout all devices
      .addCase(logoutAll.fulfilled, (state) => {
        resetSession(state);
      })

      .addCase(logoutAll.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Change password
      .addCase(changePassword.fulfilled, (state) => {
        resetSession(state);
      })

      .addCase(changePassword.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { sessionExpired, sessionRefreshed, clearAuthError } =
  authSlice.actions;

export const selectAuth = (state) => state.auth;

export default authSlice.reducer;
