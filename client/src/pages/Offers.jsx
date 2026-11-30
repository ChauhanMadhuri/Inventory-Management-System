import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiTag, FiCopy, FiCheck, FiArrowRight } from "react-icons/fi";
import API from "../api/axios";

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState(null);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/offers");
      if (res.data?.success) {
        setOffers(res.data.offers || []);
      }
    } catch (err) {
      console.warn("Failed to load offers:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6900] bg-orange-100/70 px-3.5 py-1 rounded-full">
            SAVE MORE TODAY
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">
            Deals, Promos & Coupons
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Copy any coupon code below and apply it in your shopping cart for instant checkout savings.
          </p>
        </div>

        {/* Offers Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#FF6900] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-medium mt-4">Loading active deals...</p>
          </div>
        ) : offers.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-gray-100 shadow-sm">
            <FiTag className="text-4xl text-gray-300 mx-auto mb-3" />
            <p className="font-bold text-gray-800">No active offers right now</p>
            <p className="text-xs text-gray-500 mt-1 mb-6">Check back soon for seasonal promotions!</p>
            <Link to="/product" className="bg-[#FF6900] text-white px-5 py-2.5 rounded-xl text-xs font-bold">
              Shop Current Items
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer) => {
              const isCopied = copiedCode === offer.couponCode;
              const formattedDiscount =
                offer.discountType === "percentage"
                  ? `${offer.discountValue}% OFF`
                  : `₹${offer.discountValue} FLAT OFF`;

              return (
                <div
                  key={offer._id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition duration-300 flex flex-col justify-between"
                >
                  {/* Top Banner */}
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-6 text-white relative">
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-white/20 px-2.5 py-1 rounded-full">
                      PROMOTIONAL VOUCHER
                    </span>
                    <h2 className="text-3xl font-extrabold mt-3">
                      {formattedDiscount}
                    </h2>
                    <p className="text-xs text-orange-100 mt-1 font-medium">
                      {offer.title}
                    </p>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {offer.description || "Apply this promotional coupon during checkout for instant savings."}
                    </p>

                    {/* Coupon Box */}
                    <div className="bg-orange-50/50 border border-dashed border-orange-200 rounded-2xl p-4 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400">Coupon Code</p>
                        <p className="font-extrabold text-[#FF6900] text-lg tracking-wider">
                          {offer.couponCode}
                        </p>
                      </div>

                      <button
                        onClick={() => handleCopy(offer.couponCode)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
                          isCopied
                            ? "bg-green-600 text-white"
                            : "bg-[#FF6900] hover:bg-orange-600 text-white shadow-sm"
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <FiCheck /> Copied!
                          </>
                        ) : (
                          <>
                            <FiCopy /> Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-100">
                      <span>Valid until:</span>
                      <span className="font-semibold text-gray-700">
                        {offer.endDate
                          ? new Date(offer.endDate).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric"
                            })
                          : "Ongoing"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <div className="mt-14 bg-gray-900 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to Apply Your Discount?</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mt-2 mb-6">
            Explore our collection, add items to cart, and paste your coupon for immediate reductions.
          </p>
          <Link
            to="/product"
            className="inline-flex items-center gap-2 bg-[#FF6900] hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-bold transition shadow-lg shadow-orange-500/20"
          >
            Start Shopping Now <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Offers;
