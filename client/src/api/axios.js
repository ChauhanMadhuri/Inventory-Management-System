import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Request Interceptor: Attach Customer JWT Token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("customer_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401 Unauthorized globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const currentPath = window.location.pathname;
      if (!currentPath.includes("login") && !currentPath.includes("register")) {
        if (localStorage.getItem("customer_token")) {
          localStorage.removeItem("customer_token");
          localStorage.removeItem("customer_user");
        }
      }
    }
    return Promise.reject(error);
  }
);

export default API;
