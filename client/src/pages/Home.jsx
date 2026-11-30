import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiTruck,
  FiShield,
  FiHeadphones,
  FiRefreshCw,
  FiShoppingBag,
  FiStar,
  FiCheck
} from "react-icons/fi";
import API from "../api/axios";
import { useCart } from "../context/CartContext";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      const [catRes, prodRes] = await Promise.all([
        API.get("/categories"),
        API.get("/products?featured=true")
      ]);

      if (catRes.data?.success) {
        setCategories(catRes.data.categories || []);
      }

      if (prodRes.data?.success) {
        let prods = prodRes.data.products || [];
        // If no featured, fallback to latest 4
        if (prods.length === 0) {
          const allRes = await API.get("/products");
          prods = allRes.data?.products?.slice(0, 4) || [];
        }
        setFeaturedProducts(prods.slice(0, 4));
      }
    } catch (err) {
      console.warn("Home data fetch:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setAddedId(product._id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const features = [
    {
      icon: <FiTruck />,
      title: "Free Delivery",
      description: "On orders above ₹999",
    },
    {
      icon: <FiShield />,
      title: "Secure Payment",
      description: "100% verified transactions",
    },
    {
      icon: <FiRefreshCw />,
      title: "Easy Returns",
      description: "Hassle-free return policy",
    },
    {
      icon: <FiHeadphones />,
      title: "24/7 Support",
      description: "Expert assistance anytime",
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#FFF7ED] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
            <div>
              <span className="inline-block bg-orange-100 text-[#FF6900] px-4 py-1.5 rounded-full text-xs font-bold tracking-wide mb-5">
                ● Live Inventory Store & Order Hub
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                Everything You Need,{" "}
                <span className="text-[#FF6900]">All in One Place.</span>
              </h1>

              <p className="text-gray-600 text-base sm:text-lg mt-6 leading-relaxed max-w-lg">
                Discover quality products at wholesale & retail prices. Shop smoothly with live stock availability, instant coupons, and tracked deliveries.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/product"
                  className="inline-flex items-center gap-2 bg-[#FF6900] hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-bold transition shadow-lg shadow-orange-500/20"
                >
                  Shop Now <FiArrowRight />
                </Link>

                <Link
                  to="/offers"
                  className="inline-flex items-center gap-2 border border-gray-300 hover:border-[#FF6900] hover:text-[#FF6900] text-gray-800 px-7 py-3.5 rounded-xl font-bold transition"
                >
                  Explore Deals
                </Link>
              </div>

              <div className="flex items-center gap-8 mt-12 pt-8 border-t border-gray-200">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">500+</h3>
                  <p className="text-xs text-gray-500">Products Catalogued</p>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">100%</h3>
                  <p className="text-xs text-gray-500">Live MongoDB Synced</p>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">4.9 ★</h3>
                  <p className="text-xs text-gray-500">Customer Rating</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1000"
                  alt="Online Shopping Experience"
                  className="w-full h-[360px] sm:h-[460px] object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-5 border border-white/40 max-w-xs">
                <p className="text-xs font-semibold text-[#FF6900] uppercase">Special Promo</p>
                <h4 className="text-lg font-bold text-gray-900 mt-1">Up to 30% OFF</h4>
                <p className="text-xs text-gray-500 mt-1">Use coupon codes on your cart checkout today!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition"
            >
              <div className="text-2xl text-[#FF6900] bg-orange-50 p-3.5 rounded-xl">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-gray-50/60 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[#FF6900] font-bold text-xs uppercase tracking-wider mb-1">
                TOP CATEGORIES
              </p>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Shop By Category
              </h2>
            </div>

            <Link
              to="/category"
              className="inline-flex items-center gap-1.5 text-sm text-[#FF6900] font-bold hover:gap-2.5 transition-all"
            >
              View All <FiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {categories.slice(0, 5).map((category) => (
              <Link
                to={`/product?category=${encodeURIComponent(category.name)}`}
                key={category._id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col justify-between"
              >
                <div className="h-36 overflow-hidden bg-gray-50">
                  <img
                    src={category.image || "https://placehold.co/300"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm group-hover:text-[#FF6900] transition">
                      {category.name}
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {category.productCount ? `${category.productCount} items` : "Explore"}
                    </p>
                  </div>
                  <FiArrowRight className="text-[#FF6900] opacity-0 group-hover:opacity-100 transition" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#FF6900] font-bold text-xs uppercase tracking-wider mb-1">
              CURATED SELECTION
            </p>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Featured Products
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Top-selling inventory items ready for immediate dispatch
            </p>
          </div>

          <Link
            to="/product"
            className="inline-flex items-center gap-1.5 text-sm text-[#FF6900] font-bold hover:gap-2.5 transition-all"
          >
            All Products <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const isOutOfStock = product.stock <= 0;
            const isAdded = addedId === product._id;
            const categoryName =
              typeof product.category === "object"
                ? product.category?.name
                : product.category || "General";

            return (
              <div
                key={product._id}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative bg-gray-50 h-56 p-4 flex items-center justify-center overflow-hidden">
                    {product.originalPrice > product.price && (
                      <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        SALE
                      </span>
                    )}
                    <Link to={`/product/${product._id}`}>
                      <img
                        src={product.image || "https://placehold.co/300"}
                        alt={product.name}
                        className="max-h-44 w-auto object-contain mix-blend-multiply group-hover:scale-105 transition duration-300"
                      />
                    </Link>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-bold text-[#FF6900] uppercase tracking-wider">
                      {categoryName}
                    </p>
                    <Link to={`/product/${product._id}`}>
                      <h3 className="font-bold text-gray-900 text-base mt-1 line-clamp-1 group-hover:text-[#FF6900] transition">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-1 mt-2 text-amber-500 text-xs">
                      <FiStar className="fill-current" />
                      <span className="text-gray-600 font-bold">4.8</span>
                      <span className="text-gray-400">· {product.stock} in stock</span>
                    </div>

                    <div className="flex items-baseline gap-2 mt-3">
                      <span className="text-xl font-extrabold text-gray-900">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-gray-400 line-through">
                          ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={isOutOfStock}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                      isAdded
                        ? "bg-green-600 text-white"
                        : "bg-gray-900 hover:bg-[#FF6900] text-white disabled:opacity-50"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <FiCheck /> Added to Cart!
                      </>
                    ) : (
                      <>
                        <FiShoppingBag /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-gray-900 via-slate-900 to-orange-950 rounded-3xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="p-8 sm:p-14">
              <span className="text-orange-400 font-bold text-xs uppercase tracking-widest">
                LIMITED PERIOD DISCOUNT
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 leading-tight">
                Use Coupon <span className="text-orange-400">ELECTRO30</span> for 30% OFF
              </h2>
              <p className="text-gray-300 text-sm mt-4 leading-relaxed">
                Save big on premium electronics, headphones, watches, and smart lifestyle accessories across the entire store.
              </p>
              <div className="mt-8 flex gap-4">
                <Link
                  to="/offers"
                  className="bg-[#FF6900] hover:bg-orange-600 text-white font-bold px-7 py-3 rounded-xl text-sm transition shadow-lg shadow-orange-500/20"
                >
                  View All Coupons
                </Link>
                <Link
                  to="/product"
                  className="border border-white/30 text-white hover:bg-white/10 font-bold px-7 py-3 rounded-xl text-sm transition"
                >
                  Browse Store
                </Link>
              </div>
            </div>

            <div className="h-64 md:h-full">
              <img
                src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=900"
                alt="Promo Shopping Offers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
