import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiGrid, FiBox, FiLayers, FiShoppingBag, FiActivity,
  FiTruck, FiUsers, FiLogOut, FiMenu, FiX
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FiGrid /> },
    { name: "Products", path: "/admin/products", icon: <FiBox /> },
    { name: "Categories", path: "/admin/categories", icon: <FiLayers /> },
    { name: "Orders", path: "/admin/orders", icon: <FiShoppingBag /> },
    { name: "Customers", path: "/admin/customers", icon: <FiUsers /> },
    { name: "Stock / Inventory", path: "/admin/stock", icon: <FiActivity /> },
    { name: "Suppliers", path: "/admin/suppliers", icon: <FiTruck /> }
  ];

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/admin/login", { replace: true });
  };

  const navigation = (mobile = false) => (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 p-5 sm:p-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-xl text-orange-500">
            <FiBox />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-bold leading-tight text-white">
              Inventory<span className="text-orange-500">Pro</span>
            </h1>
            <p className="text-[11px] text-slate-400">Admin Control Panel</p>
          </div>
        </div>
        {mobile && (
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-800"
          >
            <FiX size={21} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto p-4">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                  : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-slate-800 p-4">
        <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-800 bg-slate-800/40 px-3 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-white">{user?.name || "Admin"}</p>
            <p className="truncate text-[10px] text-slate-400">{user?.email || ""}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold text-rose-400 transition hover:bg-rose-950/30 hover:text-rose-300"
        >
          <FiLogOut className="text-base" />
          Sign Out
        </button>
      </div>
    </>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex w-full items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-3 text-white md:hidden">
        <div className="flex items-center gap-2">
          <span className="text-xl text-orange-500"><FiBox /></span>
          <span className="font-bold">Inventory<span className="text-orange-500">Pro</span></span>
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          className="rounded-lg p-2 text-white hover:bg-slate-800"
        >
          <FiMenu size={23} />
        </button>
      </div>

      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-900 text-white md:sticky md:top-0 md:flex md:h-screen">
        {navigation()}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            aria-label="Close navigation overlay"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60"
          />
          <aside className="relative flex h-full w-[min(18rem,85vw)] flex-col border-r border-slate-800 bg-slate-900 text-white shadow-2xl">
            {navigation(true)}
          </aside>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
