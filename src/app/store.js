import { configureStore } from "@reduxjs/toolkit";

import authReducer, {
  sessionExpired,
  sessionRefreshed,
  validateUser,
} from "../features/auth/authSlice";

import { configureAuthCallbacks } from "../services/api";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

configureAuthCallbacks({
  onExpired: () => {
    store.dispatch(sessionExpired());
  },

  onRefreshed: (user) => {
    store.dispatch(sessionRefreshed(validateUser(user)));
  },
});

export default store;
