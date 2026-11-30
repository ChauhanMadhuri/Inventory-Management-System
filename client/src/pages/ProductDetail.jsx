import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiShoppingCart, FiCheck, FiTruck, FiShield, FiStar, FiAlertCircle } from "react-icons/fi";
import API from "../api/axios";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await API.get(`/products/${id}`);
      if (res.data?.success) {
        setProduct(res.data.product);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Product not found");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, quantity);
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#FF6900] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">{error || "The requested item is not available."}</p>
          <Link
            to="/product"
            className="inline-flex items-center gap-2 bg-[#FF6900] text-white px-6 py-3 rounded-xl font-semibold"
          >
            <FiArrowLeft /> Return to Products
          </Link>
        </div>
      </div>
    );
  }

  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb / Back */}
        <div className="mb-6">
          <Link
            to="/product"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#FF6900] font-medium transition"
          >
            <FiArrowLeft /> Back to Products
          </Link>
        </div>

        {/* Product Box */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="bg-gray-50 rounded-2xl p-8 flex items-center justify-center min-h-[350px] relative">
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                {discountPercent}% OFF
              </span>
            )}
            {product.isFeatured && (
              <span className="absolute top-4 right-4 bg-orange-100 text-[#FF6900] text-xs font-bold px-3 py-1 rounded-full">
                ★ Featured
              </span>
            )}
            <img
              src={product.image || "https://placehold.co/400"}
              alt={product.name}
              className="max-h-96 w-auto object-contain mix-blend-multiply hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              {product.category && (
                <span className="text-xs font-bold uppercase text-[#FF6900] tracking-wider bg-orange-50 px-3 py-1 rounded-md">
                  {typeof product.category === "object" ? product.category.name : product.category}
                </span>
              )}

              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3 leading-tight">
                {product.name}
              </h1>

              {product.sku && (
                <p className="text-xs text-gray-400 mt-1">SKU: {product.sku}</p>
              )}

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3 text-amber-500 text-sm">
                <div className="flex">
                  <FiStar className="fill-current" />
                  <FiStar className="fill-current" />
                  <FiStar className="fill-current" />
                  <FiStar className="fill-current" />
                  <FiStar className="fill-current" />
                </div>
                <span className="text-gray-600 font-semibold text-xs">
                  4.8 (Verified Quality)
                </span>
              </div>

              {/* Price & Savings */}
              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-gray-400 line-through">
                    ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
                    Save ₹{(product.originalPrice - product.price).toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* Stock Status Badge */}
              <div className="mt-4">
                {isOutOfStock ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg">
                    <FiAlertCircle /> Out of Stock
                  </span>
                ) : isLowStock ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
                    <FiAlertCircle /> Only {product.stock} units left in stock!
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
                    <FiCheck /> In Stock ({product.stock} available)
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mt-6">
                <h3 className="text-sm font-bold text-gray-900 mb-2">Product Description</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="pt-6 border-t border-gray-100 space-y-4">
              {!isOutOfStock && (
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-gray-700 uppercase">Quantity:</span>
                  <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-gray-700 hover:text-[#FF6900] shadow-sm transition"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-bold text-sm text-gray-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-gray-700 hover:text-[#FF6900] shadow-sm transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition duration-200 shadow-md ${
                    added
                      ? "bg-green-600 text-white"
                      : "bg-[#FF6900] hover:bg-orange-600 text-white disabled:opacity-50"
                  }`}
                >
                  {added ? (
                    <>
                      <FiCheck /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <FiShoppingCart /> Add to Cart
                    </>
                  )}
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className="flex-1 py-3.5 px-6 rounded-xl font-bold bg-gray-900 hover:bg-black text-white disabled:opacity-50 transition duration-200 shadow-md"
                >
                  Buy Now
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-2 gap-3 pt-3 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <FiTruck className="text-[#FF6900] text-base" /> Free Delivery over ₹999
                </div>
                <div className="flex items-center gap-2">
                  <FiShield className="text-[#FF6900] text-base" /> 100% Genuine Product
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
