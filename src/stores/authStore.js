import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { loginApi, getMeApi } from "../services/authService";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(sessionStorage.getItem("token") || "");

  const user = ref(null);

  const loading = ref(false);
  const error = ref("");

  // Getters
  const isAuthenticated = computed(() => {
    return !!token.value && !!user.value;
  });

  const isAdmin = computed(() => {
    return user.value?.role === "ADMIN";
  });

  const isCustomer = computed(() => {
    return user.value?.role === "CUSTOMER";
  });

  // Login action
  const login = async (credentials) => {
    loading.value = true;
    error.value = "";

    try {
      const response = await loginApi(credentials);

      token.value = response.data.data.token;
      user.value = response.data.data.user;

      sessionStorage.setItem("token", token.value);

      sessionStorage.setItem("user", JSON.stringify(user.value));

      return true;
    } catch (err) {
      console.log("Login Error:", err);
      console.log("Error Message:", err.message);
      console.log("Error Response:", err.response?.data);

      error.value =
        err.response?.data?.message || err.message || "Login failed";

      return false;
    } finally {
      loading.value = false;
    }
  };

  // Restore session after page refresh
  const restoreSession = async () => {
    if (!token.value) return false;

    try {
      const response = await getMeApi();

      user.value = response.data.data;

      return true;
    } catch {
      logout();
      return false;
    }
  };

  // Logout action
  const logout = () => {
    token.value = "";
    user.value = null;
    error.value = "";

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
  };

  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    isAdmin,
    isCustomer,
    login,
    restoreSession,
    logout,
  };
});
