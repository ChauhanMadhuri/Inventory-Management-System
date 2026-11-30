import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(true);

  // Re-verify current session on reload
  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        try {
          const res = await API.get("/auth/me");
          if (res.data?.success && res.data.user) {
            setUser(res.data.user);
            localStorage.setItem("user", JSON.stringify(res.data.user));
          }
        } catch (error) {
          console.warn("Session check failed:", error.message);
          logout();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Customer / General Login
  const login = async (email, password) => {
    const res = await API.post("/auth/login", { email, password });
    const data = res.data;

    if (data.success && data.token && data.user) {
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      return data;
    } else {
      throw new Error(data.message || "Login failed");
    }
  };

  // Admin Login: enforces role === "admin"
  const adminLogin = async (email, password) => {
    const res = await API.post("/auth/login", { email, password });
    const data = res.data;

    if (data.success && data.token && data.user) {
      if (data.user.role !== "admin") {
        throw new Error("Access denied. Admin privileges required.");
      }
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      return data;
    } else {
      throw new Error(data.message || "Admin login failed");
    }
  };

  // Register
  const register = async (userData) => {
    const res = await API.post("/auth/register", userData);
    return res.data;
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const isAuthenticated = !!token && !!user;
  const isAdmin = isAuthenticated && user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        adminLogin,
        register,
        logout,
        isAuthenticated,
        isAdmin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
