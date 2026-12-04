import React, { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

const CLIENT_URL = import.meta.env.VITE_CLIENT_URL || "http://localhost:5173";

const RedirectToCommonLogin = () => {
  useEffect(() => {
    window.location.replace(`${CLIENT_URL}/login`);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm text-slate-300 font-medium">Redirecting to login...</p>
      </div>
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return <RedirectToCommonLogin />;
  }

  return children;
};

export default ProtectedRoute;
