import api from "./api";
import authClient from "./authClient";

export const loginApi = (credentials) => {
  return authClient.post("/auth/login", credentials);
};

export const getMeApi = () => {
  return api.get("/auth/me");
};

export const logoutApi = () => {
  return authClient.post("/auth/logout");
};

export const logoutAllApi = () => {
  return api.post("/auth/logout-all");
};

export const changePasswordApi = (data) => {
  return api.put("/auth/change-password", data);
};
