import API from "../api/axios";

export const authService = {
  // Login customer / user
  login: async (credentials) => {
    const response = await API.post("/auth/login", credentials);
    return response.data;
  },

  // Register new customer
  register: async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
  },

  // Get current user profile
  getProfile: async () => {
    const response = await API.get("/auth/me");
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};

export default authService;
