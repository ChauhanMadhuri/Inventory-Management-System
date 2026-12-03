import React, { useState, useEffect } from "react";
import {
  FiSearch,
  FiTrash2,
  FiRefreshCw,
  FiShoppingBag,
  FiCalendar,
  FiMapPin,
  FiDollarSign
} from "react-icons/fi";
import AdminSidebar from "../components/admin/AdminSidebar";
import API from "../api/axios";

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const url = statusFilter === "All" ? "/orders" : `/orders?status=${statusFilter}`;
      const res = await API.get(url);
      if (res.data?.success) {
        setOrders(res.data.orders || []);
      }
    } catch (err) {
      console.error("Orders fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await API.put(`/orders/${orderId}/status`, { orderStatus: newStatus });
      if (res.data?.success) {
        setOrders((prev) =>
          prev.map((o) => (o._id === orderId ? { ...o, orderStatus: newStatus } : o))
        );
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  const handleDelete = async (orderId) => {
    if (!window.confirm("Are you sure you want to permanently delete this order record?")) return;

    try {
      const res = await API.delete(`/orders/${orderId}`);
      if (res.data?.success) {
        setOrders((prev) => prev.filter((o) => o._id !== orderId));
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete order");
    }
  };

  const filteredOrders = orders.filter((o) => {
    const q = search.toLowerCase();
    const idMatch = o._id?.toLowerCase().includes(q);
    const custMatch = o.customer?.name?.toLowerCase().includes(q);
    const phoneMatch = o.customer?.phone?.includes(q) || o.shippingAddress?.phone?.includes(q);
    const itemMatch = o.items?.some((i) => i.name.toLowerCase().includes(q));
    return idMatch || custMatch || phoneMatch || itemMatch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Confirmed":
      case "Processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Delivered":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Cancelled":
        return "bg-rose-100 text-rose-800 border-rose-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
              Manage Orders & Fulfillments
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Process customer orders, update tracking statuses, and review invoices
            </p>
          </div>

          <button
            onClick={fetchOrders}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm hover:border-orange-500 transition"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order ID, customer name, phone, item..."
              className="w-full border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-sm outline-none focus:border-orange-500"
            />
            <FiSearch className="absolute left-4 top-3 text-slate-400" />
          </div>

          {/* Status Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1">
            {["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map(
              (st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
                    statusFilter === st
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[950px]">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="p-4">Order ID & Date</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total Amount</th>
                  <th className="p-4">Payment</th>
                  <th className="p-4">Status & Action</th>
                  <th className="p-4 text-center">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-slate-50/60 transition">
                    {/* Order ID & Date */}
                    <td className="p-4">
                      <p className="font-bold text-slate-800">
                        #{order._id.slice(-8).toUpperCase()}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                        <FiCalendar size={12} />
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short"
                        })}
                      </p>
                    </td>

                    {/* Customer */}
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">
                        {order.customer?.name || order.shippingAddress?.name || "Customer"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {order.shippingAddress?.phone || order.customer?.phone || ""}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate max-w-xs">
                        {order.shippingAddress?.city}, {order.shippingAddress?.state}
                      </p>
                    </td>

                    {/* Items */}
                    <td className="p-4">
                      <div className="space-y-1">
                        {order.items?.map((item, idx) => (
                          <p key={idx} className="text-xs text-slate-700">
                            <strong>{item.quantity}x</strong> {item.name}
                          </p>
                        ))}
                      </div>
                    </td>

                    {/* Total Amount */}
                    <td className="p-4 font-extrabold text-slate-900">
                      ₹{order.totalAmount?.toLocaleString("en-IN")}
                    </td>

                    {/* Payment */}
                    <td className="p-4">
                      <p className="text-xs font-semibold text-slate-700">
                        {order.paymentMethod}
                      </p>
                      <span
                        className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded mt-0.5 ${
                          order.paymentStatus === "Paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>

                    {/* Status Dropdown */}
                    <td className="p-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-xl border outline-none cursor-pointer ${getStatusBadge(
                          order.orderStatus
                        )}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    {/* Delete */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleDelete(order._id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                        title="Delete order"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-slate-400 text-sm">
                      No orders found for this criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManageOrders;
