import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("admin_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("admin_token") || "");
  const [loading, setLoading] = useState(true);

  // Re-verify current admin session on reload
  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem("admin_token");
      if (storedToken) {
        try {
          const res = await API.get("/auth/me");
          if (res.data?.success && res.data.user && res.data.user.role === "admin") {
            setUser(res.data.user);
            localStorage.setItem("admin_user", JSON.stringify(res.data.user));
          } else {
            logout();
          }
        } catch (error) {
          console.warn("Admin session check failed:", error.message);
          logout();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Admin Login (only allows role === "admin")
  const adminLogin = async (email, password) => {
    const res = await API.post("/auth/login", {
      email,
      password,
      expectedRole: "admin"
    });
    const data = res.data;

    if (data.success && data.token && data.user) {
      if (data.user.role !== "admin") {
        throw new Error("Access denied. Only Admins can log in to the Admin Panel.");
      }

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("admin_token", data.token);
      localStorage.setItem("admin_user", JSON.stringify(data.user));
      return data;
    } else {
      throw new Error(data.message || "Admin login failed");
    }
  };

  // Logout (only clears admin session)
  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
  };

  const isAuthenticated = !!token && !!user;
  const isAdmin = isAuthenticated && user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        adminLogin,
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
