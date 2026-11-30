import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiShield, FiTruck, FiCreditCard } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    cartItems,
    subtotal,
    shippingCharge,
    discountAmount,
    finalTotal,
    clearCart
  } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "380001",
    paymentMethod: "COD"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      navigate("/cart");
      return;
    }

    if (!formData.name || !formData.phone || !formData.address) {
      setError("Please complete all shipping address fields.");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        items: cartItems.map((item) => ({
          product: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity
        })),
        shippingAddress: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          pincode: formData.pincode.trim()
        },
        paymentMethod: formData.paymentMethod,
        subtotal,
        shippingCharge,
        discount: discountAmount,
        totalAmount: finalTotal
      };

      const res = await API.post("/orders", orderData);

      if (res.data?.success) {
        clearCart();
        alert("🎉 Order placed successfully!");
        navigate("/orders");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Cart is Empty</h2>
          <p className="text-gray-500 mb-6">Add items to cart before proceeding to checkout.</p>
          <Link to="/product" className="bg-[#FF6900] text-white px-6 py-3 rounded-xl font-semibold">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-500 text-sm mt-1">
            Complete your shipping details to place your order
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Shipping & Payment Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Address */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <FiTruck className="text-[#FF6900]" /> 1. Shipping Address
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                      Recipient Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. John Doe"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 9876543210"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                      Delivery Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      rows="3"
                      placeholder="House/Flat number, street name, locality"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <FiCreditCard className="text-[#FF6900]" /> 2. Payment Method
                </h2>

                <div className="space-y-3">
                  <label
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${
                      formData.paymentMethod === "COD"
                        ? "border-[#FF6900] bg-orange-50/40"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="COD"
                        checked={formData.paymentMethod === "COD"}
                        onChange={handleChange}
                        className="accent-[#FF6900] w-4 h-4"
                      />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">Cash on Delivery (COD)</p>
                        <p className="text-xs text-gray-500">Pay cash or scan QR upon physical package arrival.</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-1 rounded-md">
                      Available
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${
                      formData.paymentMethod === "Online"
                        ? "border-[#FF6900] bg-orange-50/40"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="Online"
                        checked={formData.paymentMethod === "Online"}
                        onChange={handleChange}
                        className="accent-[#FF6900] w-4 h-4"
                      />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">Online Payment (UPI / Cards / NetBanking)</p>
                        <p className="text-xs text-gray-500">Fast digital verification and simulated zero-fee gateway.</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                      Instant Confirmation
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Review & Submit */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 text-base pb-3 border-b border-gray-100">
                  Items in Order ({cartItems.length})
                </h3>

                <div className="max-h-60 overflow-y-auto divide-y divide-gray-100 my-3">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                      <div className="truncate flex-1">
                        <p className="font-semibold text-gray-800 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity} × ₹{item.price}</p>
                      </div>
                      <span className="font-bold text-gray-900">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-gray-100 space-y-2.5 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-gray-900">
                      {shippingCharge === 0 ? <span className="text-green-600">FREE</span> : `₹${shippingCharge}`}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span className="font-bold">-₹{discountAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                    <span className="font-bold text-base text-gray-900">Final Total</span>
                    <span className="font-extrabold text-2xl text-[#FF6900]">
                      ₹{finalTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {error && (
                  <div className="mt-4 bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-200">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 bg-[#FF6900] hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition duration-200 shadow-lg shadow-orange-500/20 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  <FiCheckCircle /> {loading ? "Processing Order..." : "Confirm & Place Order"}
                </button>

                <p className="text-[11px] text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
                  <FiShield /> Safe & encrypted SSL transaction
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
