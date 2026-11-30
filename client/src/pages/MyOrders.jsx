import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiPackage, FiCalendar, FiMapPin, FiTruck, FiXCircle, FiRefreshCw } from "react-icons/fi";
import API from "../api/axios";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await API.get("/orders/my-orders");
      if (res.data?.success) {
        setOrders(res.data.orders || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load your orders");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      const res = await API.put(`/orders/my-orders/${orderId}/cancel`);
      if (res.data?.success) {
        alert("Order cancelled successfully");
        fetchOrders();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel order");
    }
  };

  const getStatusColor = (status) => {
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
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Orders & Shipments
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Track real-time status and view history of your purchases
            </p>
          </div>

          <button
            onClick={fetchOrders}
            className="self-start sm:self-auto inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-[#FF6900] text-gray-700 px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh Status
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#FF6900] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-medium mt-4">Loading your orders...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-200 text-center">
            <p>{error}</p>
            <button
              onClick={fetchOrders}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-semibold"
            >
              Retry
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-orange-100 max-w-md mx-auto">
            <div className="w-16 h-16 bg-orange-100 text-[#FF6900] rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              <FiPackage />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Orders Yet</h3>
            <p className="text-gray-500 text-sm mb-6">
              You haven't placed any orders yet. Start exploring our top collection today!
            </p>
            <Link
              to="/product"
              className="inline-block bg-[#FF6900] hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition"
              >
                {/* Header */}
                <div className="bg-gray-50/70 p-5 sm:px-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                    <div>
                      <span className="text-gray-400">Order ID:</span>{" "}
                      <span className="font-bold text-gray-900">
                        #{order._id.slice(-8).toUpperCase()}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <FiCalendar className="text-gray-400" />
                      <span>{new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                      })}</span>
                    </div>

                    <div>
                      <span className="text-gray-400">Payment:</span>{" "}
                      <span className="font-semibold text-gray-800">
                        {order.paymentMethod} ({order.paymentStatus})
                      </span>
                    </div>
                  </div>

                  {/* Status Pill */}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(
                      order.orderStatus
                    )}`}
                  >
                    ● {order.orderStatus}
                  </span>
                </div>

                {/* Items */}
                <div className="p-5 sm:px-6 divide-y divide-gray-100">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100 p-1 flex items-center justify-center">
                          <img
                            src={item.image || "https://placehold.co/100"}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">
                            Quantity: {item.quantity} × ₹{item.price.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>

                      <span className="font-bold text-gray-900 text-sm">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer with shipping address & total */}
                <div className="bg-orange-50/20 p-5 sm:px-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="text-xs text-gray-600 flex items-start gap-2">
                    <FiMapPin className="text-[#FF6900] mt-0.5 shrink-0" />
                    <span>
                      <strong>Ship to:</strong> {order.shippingAddress?.name},{" "}
                      {order.shippingAddress?.address}, {order.shippingAddress?.city},{" "}
                      {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
                    </span>
                  </div>

                  <div className="flex items-center gap-5 justify-between sm:justify-end">
                    {order.orderStatus === "Pending" && (
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1"
                      >
                        <FiXCircle /> Cancel Order
                      </button>
                    )}

                    <div className="text-right">
                      <span className="text-xs text-gray-500">Total Paid: </span>
                      <span className="text-xl font-extrabold text-[#FF6900]">
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
