import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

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

    try {
      setLoading(true);

      const res = await login(formData.email.trim(), formData.password);
      const role = res.user?.role?.toLowerCase();

      if (role === "admin") {
        window.location.href = `${ADMIN_URL}/admin/dashboard?token=${encodeURIComponent(res.token)}`;
        return;
      }

      const from = location.state?.from?.pathname;
      navigate(from || "/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed! Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Section */}
        <div className="bg-[#FF6900] text-white p-8 md:p-12 flex flex-col justify-between">
          <div>
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              WELCOME BACK
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Glad to See You!
            </h1>

            <p className="text-sm text-orange-50 leading-7 mb-8">
              Login to your account to manage your shopping cart, track shipments, and explore the latest collection.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">✓</span>
                <p className="text-sm">Personalized Shopping & Wishlist</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">✓</span>
                <p className="text-sm">Real-time Order Updates</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">✓</span>
                <p className="text-sm">Secure Authentication with JWT</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/20">
            <h2 className="text-xl font-bold">InventoryStore.</h2>
            <p className="text-orange-100 text-xs mt-1">
              Everything You Need, All in One Place.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-6 sm:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#111827]">
              Login to Your Account
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Please enter your login details to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900] focus:ring-1 focus:ring-[#FF6900]"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase text-gray-600">
                  Password
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-16 text-sm outline-none focus:border-[#FF6900] focus:ring-1 focus:ring-[#FF6900]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-xs text-[#FF6900] font-semibold"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-200 font-medium">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF6900] hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-md disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login to Account"}
            </button>
          </form>

          {/* Links */}
          <div className="mt-8 space-y-3 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#FF6900] font-semibold hover:underline"
              >
                Register Now
              </Link>
            </p>

            <div>
              <Link
                to="/"
                className="text-xs text-gray-400 hover:text-gray-600 transition"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
