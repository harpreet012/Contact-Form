import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  headers: {
    "Content-Type": "application/json",
  },

  timeout: 10000,
});

// Request interceptor to automatically attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("admin_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Handle API error responses uniformly
 */
const handleError = (error) => {
  if (error.response) {
    throw error.response.data;
  }

  if (error.request) {
    throw {
      success: false,
      message: "Unable to reach the server. Please try again later.",
    };
  }

  throw {
    success: false,
    message: "Something went wrong.",
  };
};

/*
|--------------------------------------------------------------------------
| Submit Contact Form
|--------------------------------------------------------------------------
*/

export const submitContact = async (formData) => {
  try {
    const response = await api.post("/contact", formData);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

/*
|--------------------------------------------------------------------------
| Admin Functions
|--------------------------------------------------------------------------
*/

/**
 * Get all contact messages with search and pagination
 */
export const getContacts = async (page = 1, limit = 10, search = "") => {
  try {
    const response = await api.get("/contact", {
      params: { page, limit, search },
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

/**
 * Delete a contact submission
 */
export const deleteContact = async (id) => {
  try {
    const response = await api.delete(`/contact/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

/**
 * Mark contact submission read/unread
 */
export const markContactReadStatus = async (id, isRead) => {
  try {
    const response = await api.patch(`/contact/${id}/read`, { isRead });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

/**
 * Get dashboard statistics (Total, Today, Unread)
 */
export const getDashboardStats = async () => {
  try {
    const response = await api.get("/contact/stats");
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export default api;
