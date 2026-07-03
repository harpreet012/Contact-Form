import api from "./contact.service";

/**
 * Perform login request
 * @param {Object} credentials - { email, password }
 */
export const login = async (credentials) => {
  try {
    const response = await api.post("/auth/login", credentials);
    if (response.data && response.data.token) {
      localStorage.setItem("admin_token", response.data.token);
      localStorage.setItem("admin_user", JSON.stringify(response.data.admin));
    }
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    }
    throw {
      success: false,
      message: error.message || "Login failed. Please try again.",
    };
  }
};

/**
 * Clear authentication credentials
 */
export const logout = () => {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("admin_user");
};

/**
 * Get stored JWT token
 */
export const getToken = () => {
  return localStorage.getItem("admin_token");
};

/**
 * Check if admin is currently authenticated
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem("admin_token");
};

/**
 * Get stored admin profile
 */
export const getAdminUser = () => {
  try {
    return JSON.parse(localStorage.getItem("admin_user"));
  } catch (e) {
    return null;
  }
};
