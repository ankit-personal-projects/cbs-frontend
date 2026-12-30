import { createSlice } from "@reduxjs/toolkit";
import { loginApi, getMeApi } from "../../services/authService";
import { getToken, saveToken, clearSession } from "../../utils/session";
import { getApiError } from "../../utils/errors";
import { ROLE_CONFIG, ROLE_VALUES } from "../../constants/roles";

export function validateUser(user) {
  if (!user || !user.id || !ROLE_VALUES.includes(user.role)) {
    throw new Error("The API returned an invalid user or role.");
  }
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
  };
}

export const createInitialAuthState = () => ({
  token: getToken(),
  user: null,
  status: getToken() ? "checking" : "anonymous",
  loading: false,
  error: "",
});

const authSlice = createSlice({
  name: "auth",
  initialState: createInitialAuthState,
  reducers: {
    authStarted(state) {
      state.loading = true;
      state.error = "";
    },
    authSucceeded(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.status = "authenticated";
      state.loading = false;
      state.error = "";
    },
    authFailed(state, action) {
      state.token = "";
      state.user = null;
      state.status = "anonymous";
      state.loading = false;
      state.error = action.payload;
    },
    signedOut(state) {
      state.token = "";
      state.user = null;
      state.status = "anonymous";
      state.loading = false;
      state.error = "";
    },
    clearError(state) {
      state.error = "";
    },
  },
});

export const { authStarted, authSucceeded, authFailed, signedOut, clearError } =
  authSlice.actions;

// Ordinary RTK thunks keep the credentials out of Redux action payloads.
export const login = (credentials) => async (dispatch, getState) => {
  if (getState().auth.loading) return false;
  dispatch(authStarted());
  try {
    const response = await loginApi(credentials);
    const data = response.data?.data;
    if (typeof data?.token !== "string" || !data.token) {
      throw new Error("The API response is missing data.token.");
    }
    const user = validateUser(data.user);
    saveToken(data.token);
    dispatch(authSucceeded({ token: data.token, user }));
    return true;
  } catch (error) {
    clearSession();
    dispatch(authFailed(getApiError(error, "Login failed")));
    return false;
  }
};

export const restoreSession = () => async (dispatch, getState) => {
  const { token, status, loading } = getState().auth;
  if (!token || status !== "checking" || loading) return;
  dispatch(authStarted());
  try {
    const response = await getMeApi();
    const user = validateUser(response.data?.data);
    if (getState().auth.token === token) {
      dispatch(authSucceeded({ token, user }));
    }
  } catch (error) {
    if (getState().auth.token === token) {
      clearSession();
      dispatch(
        authFailed(
          getApiError(error, "Your session has ended. Please sign in again."),
        ),
      );
    }
  }
};

export const logout = () => (dispatch) => {
  clearSession();
  dispatch(signedOut());
};

export const selectAuth = (state) => state.auth;
export const selectIsAuthenticated = (state) =>
  state.auth.status === "authenticated";
export const dashboardPath = (role) => {
  const config = ROLE_CONFIG[role];

  return config ? `/${config.prefix}/dashboard` : "/login";
};
export default authSlice.reducer;
