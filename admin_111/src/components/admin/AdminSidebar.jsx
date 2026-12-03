
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiBox,
  FiLayers,
  FiShoppingBag,
  FiActivity,
  FiTruck,
  FiUsers,
  FiGlobe,
  FiLogOut
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  // Admin Navigation Paths
  const navItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <FiGrid />
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: <FiBox />
    },
    {
      name: "Categories",
      path: "/admin/categories",
      icon: <FiLayers />
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: <FiShoppingBag />
    },
    {
      name: "Customers",
      path: "/admin/customers",
      icon: <FiUsers />
    },
    {
      name: "Stock / Inventory",
      path: "/admin/stock",
      icon: <FiActivity />
    },
    {
      name: "Suppliers",
      path: "/admin/suppliers",
      icon: <FiTruck />
    }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0 min-h-screen border-r border-slate-800">

      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-xl border border-orange-500/20">
          <FiBox />
        </div>

        <div>
          <h1 className="font-bold text-lg text-white leading-tight">
            Inventory<span className="text-orange-500">Pro</span>
          </h1>
          <p className="text-[11px] text-slate-400">
            Admin Control Panel
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                isActive
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info & Footer Actions */}
      <div className="p-4 border-t border-slate-800 space-y-2">

        <div className="px-3 py-2 bg-slate-800/40 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs shrink-0">
            {user?.name?.charAt(0) || "A"}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">
              {user?.name || "Admin"}
            </p>
            <p className="text-[10px] text-slate-400 truncate">
              {user?.email || "admin@inventory.com"}
            </p>
          </div>
        </div>

        {/* Customer Storefront */}
        <a
          href="http://localhost:5173/"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <FiGlobe className="text-base" />
          <span>Customer Storefront</span>
        </a>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 transition text-left"
        >
          <FiLogOut className="text-base" />
          <span>Sign Out</span>
        </button>

      </div>
    </aside>
  );
};

export default AdminSidebar;
