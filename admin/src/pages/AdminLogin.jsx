import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShield, FiArrowLeft, FiLock, FiMail, FiCheckCircle } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();

  const [formData, setFormData] = useState({
    email: "admin@inventory.com",
    password: "admin123"
  });
  

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter both email and password");
      return;
    }

    try {
      setLoading(true);
      await adminLogin(formData.email.trim(), formData.password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Admin login failed. Please verify credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950/40 p-10 border-r border-slate-800">
          <div>
            <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-2xl flex items-center justify-center text-2xl mb-6 border border-orange-500/20">
              <FiShield />
            </div>

            <h1 className="text-3xl font-bold text-white mb-3">
              Inventory Control Center
            </h1>

            <p className="text-slate-400 text-sm leading-6 mb-8">
              Secure administrative access for managing products, categories, suppliers, orders, and real-time inventory adjustments.
            </p>

            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <FiCheckCircle className="text-orange-500" />
                <span>Product & Catalog Management</span>
              </div>
              <div className="flex items-center gap-3">
                <FiCheckCircle className="text-orange-500" />
                <span>Live Stock In / Out Tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <FiCheckCircle className="text-orange-500" />
                <span>Order Processing & Status Updates</span>
              </div>
              <div className="flex items-center gap-3">
                <FiCheckCircle className="text-orange-500" />
                <span>Business Metrics & Financial Analytics</span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800">
            <p className="text-xs text-slate-500">
              Protected by JWT Authentication and MongoDB Atlas Encryption.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-slate-900">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-500 mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
              Admin Authorization
            </div>
            <h2 className="text-3xl font-bold text-white">
              Administrator Login
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Sign in with your master admin credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
                Admin Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@inventory.com"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 pl-11 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
                <FiMail className="absolute left-4 top-3.5 text-slate-500" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
                Master Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 pl-11 pr-16 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
                <FiLock className="absolute left-4 top-3.5 text-slate-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-xs text-orange-400 font-semibold"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-950/50 border border-red-800/60 text-red-300 text-xs p-3.5 rounded-xl font-medium">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-lg shadow-orange-500/20"
            >
              {loading ? "Verifying Credentials..." : "Access Admin Dashboard"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-orange-400 transition"
            >
              <FiArrowLeft /> Back to Customer Storefront
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
