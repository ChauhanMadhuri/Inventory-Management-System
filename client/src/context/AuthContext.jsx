import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("customer_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("customer_token") || "");
  const [loading, setLoading] = useState(true);

  // Re-verify current customer session on reload
  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem("customer_token");
      if (storedToken) {
        try {
          const res = await API.get("/auth/me");
          if (res.data?.success && res.data.user && res.data.user.role === "customer") {
            setUser(res.data.user);
            localStorage.setItem("customer_user", JSON.stringify(res.data.user));
          } else {
            logout();
          }
        } catch (error) {
          console.warn("Customer session check failed:", error.message);
          logout();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Customer Login (only allows role === "customer")
  const login = async (email, password) => {
    const res = await API.post("/auth/login", {
      email,
      password,
      expectedRole: "customer"
    });
    const data = res.data;

    if (data.success && data.token && data.user) {
      if (data.user.role !== "customer") {
        throw new Error("Access denied. Only Customers can log in to the Customer Panel.");
      }

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("customer_token", data.token);
      localStorage.setItem("customer_user", JSON.stringify(data.user));
      return data;
    } else {
      throw new Error(data.message || "Login failed");
    }
  };

  // Register
  const register = async (userData) => {
    const res = await API.post("/auth/register", userData);
    return res.data;
  };

  // Logout (only clears customer session)
  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("customer_token");
    localStorage.removeItem("customer_user");
  };

  const isAuthenticated = !!token && !!user && user.role === "customer";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAuthenticated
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
