
import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaThLarge,
  FaBox,
  FaShoppingCart,
  FaTruck,
  FaSignOutAlt,
  FaWarehouse
} from "react-icons/fa";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FaHome /> },
    { name: "Manage Category", path: "/admin/categories", icon: <FaThLarge /> },
    { name: "Manage Products", path: "/admin/products", icon: <FaBox /> },
    { name: "Manage Orders", path: "/admin/orders", icon: <FaShoppingCart /> },
    { name: "Manage Suppliers", path: "/admin/suppliers", icon: <FaTruck /> }
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#111111] text-white flex flex-col shrink-0">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-3 rounded-xl text-white">
            <FaWarehouse size={22} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-orange-500">Inventory</h2>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <p className="text-xs text-gray-500 uppercase px-3 mb-4">
          Main Menu
        </p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-orange-500 text-white shadow-lg"
                  : "text-gray-300 hover:bg-gray-800 hover:text-orange-400"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <NavLink
          to="/admin/login"
          className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-red-600 rounded-lg transition"
        >
          <FaSignOutAlt />
          Logout
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
