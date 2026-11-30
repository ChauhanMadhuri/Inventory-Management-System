import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiPlus, FiMinus, FiArrowRight, FiShoppingBag, FiTag } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import API from "../api/axios";

const Cart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    shippingCharge,
    discountAmount,
    finalTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMessage, setCouponMessage] = useState({ text: "", isError: false });

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    try {
      setCouponLoading(true);
      setCouponMessage({ text: "", isError: false });

      const res = await API.post("/offers/validate", {
        code: couponCode.trim(),
        cartAmount: subtotal
      });

      if (res.data?.success && res.data.coupon) {
        applyCoupon(res.data.coupon, res.data.coupon.calculatedDiscount);
        setCouponMessage({
          text: `Coupon '${res.data.coupon.code}' applied! Saved ₹${res.data.coupon.calculatedDiscount}`,
          isError: false
        });
        setCouponCode("");
      }
    } catch (error) {
      setCouponMessage({
        text: error.response?.data?.message || "Invalid coupon code",
        isError: true
      });
    } finally {
      setCouponLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[75vh] bg-[#FFF7ED]/50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-3xl p-10 text-center shadow-sm border border-orange-100">
          <div className="w-20 h-20 bg-orange-100 text-[#FF6900] rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
            <FiShoppingBag />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 text-sm mb-8 leading-6">
            Looks like you haven't added anything to your cart yet. Explore our latest collection and discover great deals!
          </p>
          <Link
            to="/product"
            className="inline-flex items-center justify-center gap-2 w-full bg-[#FF6900] hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition shadow-md"
          >
            Explore Products <FiArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Shopping Cart
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Review and manage your selected items
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-xs text-red-600 hover:text-red-800 font-semibold flex items-center gap-1.5 self-start sm:self-auto"
          >
            <FiTrash2 /> Clear Entire Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-5 hover:shadow-md transition"
              >
                {/* Product Image */}
                <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2">
                  <img
                    src={item.image || "https://placehold.co/200"}
                    alt={item.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  {item.category && (
                    <span className="text-[11px] font-semibold uppercase text-[#FF6900] tracking-wider">
                      {item.category}
                    </span>
                  )}
                  <h3 className="font-bold text-gray-900 text-base truncate">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                    <span className="font-bold text-gray-900">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                    {item.originalPrice > item.price && (
                      <span className="text-xs text-gray-400 line-through">
                        ₹{item.originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-green-600 mt-1 font-medium">
                    In Stock ({item.stock} available)
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-1 bg-gray-50">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-700 hover:text-[#FF6900] shadow-sm transition"
                    title="Decrease Quantity"
                  >
                    <FiMinus size={14} />
                  </button>
                  <span className="w-8 text-center font-bold text-sm text-gray-800">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-700 hover:text-[#FF6900] shadow-sm transition"
                    title="Increase Quantity"
                  >
                    <FiPlus size={14} />
                  </button>
                </div>

                {/* Total & Remove */}
                <div className="flex items-center gap-4">
                  <span className="font-bold text-gray-900 min-w-[70px] text-right">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 p-2 transition"
                    title="Remove item"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            ))}

            {/* Back to Shopping link */}
            <div className="pt-2">
              <Link
                to="/product"
                className="text-sm text-gray-500 hover:text-[#FF6900] font-medium transition"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary Column */}
          <div className="space-y-6">
            {/* Coupon Box */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                <FiTag className="text-[#FF6900]" /> Have a Coupon Code?
              </h3>

              {appliedCoupon ? (
                <div className="bg-green-50 border border-green-200 p-3 rounded-xl flex items-center justify-between text-xs text-green-800">
                  <div>
                    <span className="font-bold tracking-wider">{appliedCoupon.code}</span> applied!
                    <p className="text-[11px] text-green-600">Saved ₹{discountAmount.toLocaleString("en-IN")}</p>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-red-600 font-semibold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. ELECTRO30"
                    className="flex-1 uppercase border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#FF6900]"
                  />
                  <button
                    type="submit"
                    disabled={couponLoading}
                    className="bg-[#FF6900] hover:bg-orange-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition disabled:opacity-60"
                  >
                    {couponLoading ? "..." : "Apply"}
                  </button>
                </form>
              )}

              {couponMessage.text && (
                <p
                  className={`text-xs mt-2 font-medium ${
                    couponMessage.isError ? "text-red-500" : "text-green-600"
                  }`}
                >
                  {couponMessage.text}
                </p>
              )}
            </div>

            {/* Order Total Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
              <h3 className="font-bold text-gray-900 text-base pb-3 border-b border-gray-100">
                Order Summary
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping Fee</span>
                  <span className="font-semibold text-gray-900">
                    {shippingCharge === 0 ? (
                      <span className="text-green-600 font-bold">FREE</span>
                    ) : (
                      `₹${shippingCharge}`
                    )}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-bold">
                      -₹{discountAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}

                <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-base text-gray-900">Total Amount</span>
                  <span className="font-extrabold text-2xl text-[#FF6900]">
                    ₹{finalTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {shippingCharge > 0 && (
                <div className="bg-orange-50 text-orange-700 text-xs p-3 rounded-xl border border-orange-100">
                  Add items worth ₹{(1000 - subtotal).toLocaleString("en-IN")} more to unlock <strong>FREE Delivery!</strong>
                </div>
              )}

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-[#FF6900] hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition duration-200 shadow-md flex items-center justify-center gap-2"
              >
                Proceed to Checkout <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
