import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiBox,
  FiShoppingBag,
  FiUsers,
  FiAlertTriangle,
  FiDollarSign,
  FiTruck,
  FiArrowRight,
  FiRefreshCw
} from "react-icons/fi";
import AdminSidebar from "../components/admin/AdminSidebar";
import API from "../api/axios";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");
      const [dashRes, ordersRes] = await Promise.all([
        API.get("/admin/dashboard"),
        API.get("/admin/orders/recent")
      ]);

      if (dashRes.data?.success) {
        setStats(dashRes.data.dashboard);
      }
      if (ordersRes.data?.success) {
        setRecentOrders(ordersRes.data.orders || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dashboard metrics");
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Revenue",
      value: `₹${(stats?.totalRevenue || 0).toLocaleString("en-IN")}`,
      subtitle: "From delivered orders",
      icon: <FiDollarSign />,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accent: "text-emerald-600"
    },
    {
      title: "Total Products",
      value: stats?.totalProducts || 0,
      subtitle: `${stats?.totalCategories || 0} active categories`,
      icon: <FiBox />,
      color: "text-blue-600 bg-blue-50 border-blue-100",
      accent: "text-blue-600"
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders || 0,
      subtitle: `${stats?.pendingOrders || 0} pending processing`,
      icon: <FiShoppingBag />,
      color: "text-orange-600 bg-orange-50 border-orange-100",
      accent: "text-orange-600"
    },
    {
      title: "Low Stock Items",
      value: stats?.lowStockItems || 0,
      subtitle: "Requires stock reorder",
      icon: <FiAlertTriangle />,
      color: "text-rose-600 bg-rose-50 border-rose-100",
      accent: "text-rose-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8 overflow-y-auto">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md">
              ADMINISTRATIVE OVERVIEW
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 mt-2">
              Operations & Inventory Dashboard
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Live statistics connected to MongoDB Atlas database
            </p>
          </div>

          <button
            onClick={fetchDashboardData}
            className="self-start sm:self-auto inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-orange-500 text-slate-700 px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh Data
          </button>
        </div>

        {error && (
          <div className="mb-6 bg-rose-50 text-rose-700 border border-rose-200 p-4 rounded-xl text-xs font-semibold">
            {error}
          </div>
        )}

        {/* 4 Primary Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {statCards.map((card, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    {card.title}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
                    {card.value}
                  </h3>
                </div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl border ${card.color}`}>
                  {card.icon}
                </div>
              </div>

              <p className={`text-xs mt-4 font-semibold ${card.accent}`}>
                {card.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Secondary Metric Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Registered Customers</p>
              <h4 className="text-xl font-bold text-slate-800 mt-1">{stats?.totalCustomers || 0}</h4>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center text-lg">
              <FiUsers />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Authorized Suppliers</p>
              <h4 className="text-xl font-bold text-slate-800 mt-1">{stats?.totalSuppliers || 0}</h4>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center text-lg">
              <FiTruck />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Delivered Orders</p>
              <h4 className="text-xl font-bold text-slate-800 mt-1">{stats?.deliveredOrders || 0}</h4>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
              <FiShoppingBag />
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden mb-8">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-lg">Recent Customer Orders</h3>
              <p className="text-xs text-slate-400 mt-0.5">Most recent orders across all categories</p>
            </div>

            <Link
              to="/admin/orders"
              className="text-orange-600 hover:text-orange-700 font-bold text-xs inline-flex items-center gap-1.5"
            >
              Manage All Orders <FiArrowRight />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[700px]">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Items Summary</th>
                  <th className="p-4">Total Amount</th>
                  <th className="p-4">Payment</th>
                  <th className="p-4">Order Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-400 text-sm">
                      No customer orders recorded yet.
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => {
                    const statusClass =
                      order.orderStatus === "Delivered"
                        ? "bg-emerald-100 text-emerald-800"
                        : order.orderStatus === "Pending"
                        ? "bg-amber-100 text-amber-800"
                        : order.orderStatus === "Cancelled"
                        ? "bg-rose-100 text-rose-800"
                        : "bg-blue-100 text-blue-800";

                    return (
                      <tr key={order._id} className="hover:bg-slate-50/60 transition">
                        <td className="p-4 font-bold text-slate-700">
                          #{order._id.slice(-6).toUpperCase()}
                        </td>
                        <td className="p-4">
                          <p className="font-semibold text-slate-800">{order.customer?.name || "Customer"}</p>
                          <p className="text-xs text-slate-400">{order.customer?.email || ""}</p>
                        </td>
                        <td className="p-4 text-slate-600">
                          {order.items?.map((i) => `${i.name} (x${i.quantity})`).join(", ") || "Products"}
                        </td>
                        <td className="p-4 font-bold text-slate-900">
                          ₹{order.totalAmount?.toLocaleString("en-IN")}
                        </td>
                        <td className="p-4 text-xs font-semibold text-slate-600">
                          {order.paymentMethod} · {order.paymentStatus}
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusClass}`}>
                            {order.orderStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/admin/products"
            className="p-5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl text-white shadow-md hover:shadow-lg transition flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-orange-100 uppercase font-bold">Catalog Management</p>
              <h4 className="text-lg font-bold mt-1">Add / Edit Products</h4>
            </div>
            <FiArrowRight className="text-2xl" />
          </Link>

          <Link
            to="/admin/stock"
            className="p-5 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl text-white shadow-md hover:shadow-lg transition flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold">Inventory Movement</p>
              <h4 className="text-lg font-bold mt-1">Adjust Stock In / Out</h4>
            </div>
            <FiArrowRight className="text-2xl" />
          </Link>

          <Link
            to="/admin/categories"
            className="p-5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white shadow-md hover:shadow-lg transition flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-blue-100 uppercase font-bold">Departments</p>
              <h4 className="text-lg font-bold mt-1">Manage Categories</h4>
            </div>
            <FiArrowRight className="text-2xl" />
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
