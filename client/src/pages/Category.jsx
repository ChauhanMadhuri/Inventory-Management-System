import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch, FiFolder } from "react-icons/fi";
import API from "../api/axios";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await API.get("/categories");
      if (res.data?.success) {
        setCategories(res.data.categories || []);
      }
    } catch (err) {
      console.warn("Failed to load categories:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase()) ||
    (cat.description && cat.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6900] bg-orange-100/70 px-3.5 py-1 rounded-full">
            EXPLORE COLLECTIONS
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">
            Product Categories
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Organized inventory departments for fast browsing and targeted shopping
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-10 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search categories by name..."
            className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm outline-none focus:border-[#FF6900] shadow-sm"
          />
          <FiSearch className="absolute left-4 top-4 text-gray-400 text-base" />
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#FF6900] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-medium mt-4">Loading categories...</p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center max-w-md mx-auto border border-gray-100 shadow-sm">
            <FiFolder className="text-4xl text-gray-300 mx-auto mb-3" />
            <p className="font-bold text-gray-800">No categories found</p>
            <p className="text-xs text-gray-500 mt-1">Try a different search keyword</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category) => (
              <div
                key={category._id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-gray-50">
                    <img
                      src={category.image || "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500"}
                      alt={category.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-xl font-bold text-gray-900">
                        {category.name}
                      </h2>
                      <span className="text-xs font-bold bg-orange-50 text-[#FF6900] px-2.5 py-1 rounded-full">
                        {category.productCount || 0} Products
                      </span>
                    </div>

                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                      {category.description || "Browse top inventory selections in this category."}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-gray-50">
                  <Link
                    to={`/product?category=${encodeURIComponent(category.name)}`}
                    className="inline-flex items-center justify-between w-full bg-gray-50 hover:bg-[#FF6900] text-gray-800 hover:text-white font-bold py-3 px-4 rounded-xl text-xs transition duration-200 mt-4"
                  >
                    <span>View Products</span>
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;
