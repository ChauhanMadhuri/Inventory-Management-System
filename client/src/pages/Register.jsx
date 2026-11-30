import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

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

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match!");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number!");
      return;
    }

    try {
      setLoading(true);

      await register({
        fullname: formData.fullname.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
        role: "customer"
      });

      alert("Registration Successful! Please login with your credentials.");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Registration failed! Please try again."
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
              NEW CUSTOMER
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Join InventoryStore!
            </h1>

            <p className="text-sm text-orange-50 leading-7 mb-8">
              Create your account to discover quality products at amazing prices. Enjoy order tracking, fast checkout, and personalized discounts.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">✓</span>
                <p className="text-sm">Easy & Secure Online Shopping</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">✓</span>
                <p className="text-sm">Exclusive Deals & Promo Coupons</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">✓</span>
                <p className="text-sm">Real-time Order Status Updates</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20">
            <h2 className="text-xl font-bold">InventoryStore.</h2>
            <p className="text-orange-100 text-xs mt-1">
              Everything You Need, All in One Place.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-6 sm:p-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#111827]">
              Create an Account
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Fill in your details below to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900] focus:ring-1 focus:ring-[#FF6900]"
              />
            </div>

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
                placeholder="e.g. john@example.com"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900] focus:ring-1 focus:ring-[#FF6900]"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                10-Digit Mobile Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                pattern="[0-9]{10}"
                maxLength="10"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900] focus:ring-1 focus:ring-[#FF6900]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                Password (Min 6 Characters)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  minLength="6"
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

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-16 text-sm outline-none focus:border-[#FF6900] focus:ring-1 focus:ring-[#FF6900]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-3.5 text-xs text-[#FF6900] font-semibold"
                >
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-200 font-medium">
                {error}
              </div>
            )}

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF6900] hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-md disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#FF6900] font-semibold hover:underline"
            >
              Login here
            </Link>
          </p>

          <div className="text-center mt-3">
            <Link to="/" className="text-xs text-gray-400 hover:text-gray-600">
              ← Return to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
