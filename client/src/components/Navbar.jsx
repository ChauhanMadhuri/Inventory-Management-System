import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
  FiLogOut,
  FiPackage,
  FiShield,
  FiChevronDown
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItems } = useCart();

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "Products", link: "/product" },
    { name: "Categories", link: "/category" },
    { name: "Offers", link: "/offers" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contact" }
  ];

  const handleLogout = () => {
    logout();
    setUserDropdown(false);
    navigate("/");
  };

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Inventory Store Logo"
              className="w-36 h-20 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className="text-gray-700 font-medium hover:text-[#FF6900] transition duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-[#FF6900] text-2xl transition p-2"
              title="View Cart"
            >
              <FiShoppingCart />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF6900] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>

            {/* User Dropdown or Login */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2 bg-orange-50 hover:bg-orange-100 text-gray-800 px-3 py-2 rounded-xl text-sm font-semibold transition"
                >
                  <div className="w-8 h-8 rounded-full bg-[#FF6900] text-white flex items-center justify-center font-bold">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="max-w-[120px] truncate">{user?.name}</span>
                  <FiChevronDown className={`transition-transform duration-200 ${userDropdown ? "rotate-180" : ""}`} />
                </button>

                {userDropdown && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50"
                    onMouseLeave={() => setUserDropdown(false)}
                  >
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-xs text-gray-400">Signed in as</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-orange-100 text-[#FF6900]">
                        {user?.role}
                      </span>
                    </div>

                    <Link
                      to="/orders"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#FF6900] transition"
                    >
                      <FiPackage className="text-base" /> My Orders
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#FF6900] font-semibold hover:bg-orange-50 transition"
                      >
                        <FiShield className="text-base" /> Admin Dashboard
                      </Link>
                    )}

                    <div className="border-t border-gray-100 my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition text-left"
                    >
                      <FiLogOut className="text-base" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="bg-[#FF6900] hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-medium transition duration-200 shadow-sm"
                >
                  Login
                </Link>
                {/* <Link
                  to="/admin/login"
                  className="border border-gray-200 hover:border-[#FF6900] text-gray-600 hover:text-[#FF6900] px-3 py-2.5 rounded-xl text-xs font-semibold transition"
                  title="Admin Portal"
                >
                  Admin
                </Link> */}
              </div>
            )}
          </div>

          {/* Mobile Cart & Menu Button */}
          <div className="flex items-center gap-4 lg:hidden">
            <Link to="/cart" className="relative text-gray-700 text-2xl p-1">
              <FiShoppingCart />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF6900] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl text-gray-800 p-1"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4 space-y-3">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-gray-700 font-medium hover:bg-orange-50 hover:text-[#FF6900] transition"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="px-3 py-2 bg-orange-50 rounded-lg">
                    <p className="font-bold text-gray-900 text-sm">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                  <Link
                    to="/orders"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-gray-700 font-medium hover:text-[#FF6900]"
                  >
                    <FiPackage /> My Orders
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-[#FF6900] font-semibold"
                    >
                      <FiShield /> Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-red-600 font-medium"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 pt-1">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="w-full bg-[#FF6900] text-white text-center py-2.5 rounded-lg font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="w-full border border-gray-300 text-gray-700 text-center py-2.5 rounded-lg font-medium"
                  >
                    Register
                  </Link>
                  <Link
                    to="/admin/login"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-center text-xs text-gray-500 hover:text-[#FF6900] py-1"
                  >
                    Admin Portal
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
