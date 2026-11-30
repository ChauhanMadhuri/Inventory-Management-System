import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiCheck, FiFilter, FiStar } from "react-icons/fi";
import API from "../api/axios";
import { useCart } from "../context/CartContext";

const Product = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [addedId, setAddedId] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      if (res.data?.success) {
        setCategories(res.data.categories || []);
      }
    } catch (err) {
      console.warn("Failed to load categories:", err.message);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/products");
      if (res.data?.success) {
        setProducts(res.data.products || []);
      }
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setAddedId(product._id);
    setTimeout(() => setAddedId(null), 1500);
  };

  // Filter and sort products
  const filteredProducts = products.filter((product) => {
    const categoryName =
      typeof product.category === "object"
        ? product.category?.name
        : product.category || "";

    const matchesCategory =
      selectedCategory === "All" ||
      categoryName.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6900] bg-orange-100/70 px-3.5 py-1 rounded-full">
            OUR CATALOG
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">
            Explore All Products
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Discover quality inventory products with real-time stock availability and instant ordering.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products by name or details..."
                className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-[#FF6900]"
              />
              <FiSearch className="absolute left-4 top-3.5 text-gray-400 text-base" />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <span className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-1 shrink-0">
                <FiFilter /> Sort By:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#FF6900] bg-white cursor-pointer"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-2 scrollbar-none">
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchParams({});
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                selectedCategory === "All"
                  ? "bg-[#FF6900] text-white shadow-md shadow-orange-500/20"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              All Categories ({products.length})
            </button>

            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setSearchParams({ category: cat.name });
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                  selectedCategory.toLowerCase() === cat.name.toLowerCase()
                    ? "bg-[#FF6900] text-white shadow-md shadow-orange-500/20"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                {cat.name} {cat.productCount ? `(${cat.productCount})` : ""}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#FF6900] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-medium mt-4">Loading inventory...</p>
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-orange-100 max-w-md mx-auto">
            <p className="text-2xl font-bold text-gray-900 mb-2">No Products Found</p>
            <p className="text-gray-500 text-sm mb-6">
              We couldn't find any products matching your current filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchTerm("");
              }}
              className="bg-[#FF6900] text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => {
              const isOutOfStock = product.stock <= 0;
              const isLowStock = product.stock > 0 && product.stock <= 5;
              const isAdded = addedId === product._id;
              const categoryName =
                typeof product.category === "object"
                  ? product.category?.name
                  : product.category || "General";

              return (
                <div
                  key={product._id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Image Box */}
                    <div className="relative bg-gray-50 h-56 p-4 flex items-center justify-center overflow-hidden">
                      {product.originalPrice > product.price && (
                        <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                          {Math.round(
                            ((product.originalPrice - product.price) /
                              product.originalPrice) *
                              100
                          )}
                          % OFF
                        </span>
                      )}

                      {product.isFeatured && (
                        <span className="absolute top-3 right-3 bg-orange-100 text-[#FF6900] text-[10px] font-bold px-2 py-0.5 rounded-md">
                          Featured
                        </span>
                      )}

                      <Link to={`/product/${product._id}`} className="w-full h-full flex items-center justify-center">
                        <img
                          src={product.image || "https://placehold.co/300"}
                          alt={product.name}
                          className="max-h-44 w-auto object-contain mix-blend-multiply hover:scale-110 transition duration-300"
                        />
                      </Link>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                        <span className="font-semibold text-[#FF6900] uppercase tracking-wider text-[11px]">
                          {categoryName}
                        </span>
                        <div className="flex items-center gap-1 text-amber-500">
                          <FiStar className="fill-current text-xs" />
                          <span className="text-gray-600 font-semibold">4.8</span>
                        </div>
                      </div>

                      <Link to={`/product/${product._id}`}>
                        <h3 className="font-bold text-gray-900 text-base leading-snug line-clamp-1 hover:text-[#FF6900] transition">
                          {product.name}
                        </h3>
                      </Link>

                      <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Price and Stock Status */}
                      <div className="mt-4 flex items-baseline justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-extrabold text-gray-900">
                            ₹{Number(product.price).toLocaleString("en-IN")}
                          </span>
                          {product.originalPrice > product.price && (
                            <span className="text-xs text-gray-400 line-through">
                              ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            isOutOfStock
                              ? "bg-red-50 text-red-600"
                              : isLowStock
                              ? "bg-amber-50 text-amber-600"
                              : "bg-green-50 text-green-600"
                          }`}
                        >
                          {isOutOfStock
                            ? "Out of Stock"
                            : isLowStock
                            ? `Only ${product.stock} left`
                            : "In Stock"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-5 pt-0 flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={isOutOfStock}
                      className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                        isAdded
                          ? "bg-green-600 text-white"
                          : "bg-[#FF6900] hover:bg-orange-600 text-white disabled:opacity-50"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <FiCheck /> Added
                        </>
                      ) : (
                        <>
                          <FiShoppingCart /> Add to Cart
                        </>
                      )}
                    </button>

                    <Link
                      to={`/product/${product._id}`}
                      className="px-3 py-2.5 rounded-xl border border-gray-200 hover:border-[#FF6900] text-gray-700 hover:text-[#FF6900] text-xs font-bold transition text-center"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
