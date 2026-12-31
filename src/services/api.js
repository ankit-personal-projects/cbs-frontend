import axios from "axios";

import authClient from "./authClient";

import {
  getAccessToken,
  setAccessToken,
  clearAccessToken,
} from "../utils/tokenManager";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  timeout: 90000,

  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

let refreshPromise = null;

let onSessionExpired = () => {};
let onSessionRefreshed = () => {};

export const configureAuthCallbacks = ({ onExpired, onRefreshed }) => {
  onSessionExpired = onExpired;
  onSessionRefreshed = onRefreshed;
};

// Coordinate refresh requests between browser tabs.
const withRefreshLock = async (callback) => {
  if (navigator.locks?.request) {
    return navigator.locks.request("mini-cbs-auth-session", callback);
  }

  return callback();
};

export const refreshSession = () => {
  if (!refreshPromise) {
    refreshPromise = withRefreshLock(async () => {
      const response = await authClient.post("/auth/refresh");

      const data = response.data.data;

      if (!data?.accessToken || !data?.user) {
        throw new Error("Invalid refresh response");
      }

      setAccessToken(data.accessToken);

      onSessionRefreshed(data.user);

      return data;
    })
      .catch((error) => {
        clearAccessToken();

        onSessionExpired();

        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

// REQUEST INTERCEPTOR

api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error),
);

// RESPONSE INTERCEPTOR

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    const status = error.response?.status;
    const code = error.response?.data?.code;

    if (code === "SESSION_INVALID" || code === "ACCOUNT_UNAVAILABLE") {
      clearAccessToken();
      onSessionExpired();

      return Promise.reject(error);
    }

    if (
      status !== 401 ||
      code !== "ACCESS_TOKEN_EXPIRED" ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const currentToken = getAccessToken();

      const previousAuthorization = originalRequest.headers?.Authorization;

      // Another request may already have refreshed the token.
      if (currentToken && previousAuthorization !== `Bearer ${currentToken}`) {
        originalRequest.headers.Authorization = `Bearer ${currentToken}`;

        return api(originalRequest);
      }

      const { accessToken } = await refreshSession();

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  },
);

export default api;
