
import React, { useState, useEffect } from "react";
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiBox,
  FiX,
  FiRefreshCw
} from "react-icons/fi";
import AdminSidebar from "../components/admin/AdminSidebar";
import API from "../api/axios";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const emptyForm = {
    name: "",
    description: "",
    category: "",
    price: "",
    originalPrice: "",
    stock: "",
    sku: "",
    image: null,
    status: "active",
    isFeatured: false
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/products");

      if (res.data?.success) {
        setProducts(res.data.products || []);
      }
    } catch (error) {
      console.error("Products Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");

      if (res.data?.success) {
        setCategories(res.data.categories || []);
      }
    } catch (error) {
      console.error("Categories Fetch Error:", error);
    }
  };

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files?.[0] || null
          : value
    }));
  };

  // Add / Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.category ||
      formData.price === "" ||
      formData.stock === ""
    ) {
      alert("Please fill in all required fields (Name, Category, Price, Stock).");
      return;
    }

    try {
      setSubmitLoading(true);

      const data = new FormData();

      data.append("name", formData.name.trim());
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("price", formData.price);
      data.append("originalPrice", formData.originalPrice || 0);
      data.append("stock", formData.stock);
      data.append("status", formData.status);
      data.append("isFeatured", String(formData.isFeatured));

      if (formData.sku.trim()) {
        data.append("sku", formData.sku.trim());
      }

      // Upload image only when a new file is selected
      if (formData.image instanceof File) {
        data.append("image", formData.image);
      }

      if (editId) {
        await API.put(`/products/${editId}`, data);
        alert("Product updated successfully!");
      } else {
        await API.post("/products", data);
        alert("Product added successfully!");
      }

      setFormData(emptyForm);
      setEditId(null);
      setShowForm(false);

      await fetchProducts();
    } catch (error) {
      console.error("Save Product Error:", error);
      alert(error.response?.data?.message || "Failed to save product");
    } finally {
      setSubmitLoading(false);
    }
  };

  // Edit Product
  const handleEdit = (product) => {
    setFormData({
      name: product.name || "",
      description: product.description || "",
      category: product.category?._id || product.category || "",
      price: String(product.price ?? ""),
      originalPrice: String(product.originalPrice ?? ""),
      stock: String(product.stock ?? ""),
      sku: product.sku || "",
      image: null,
      status: product.status || "active",
      isFeatured: product.isFeatured || false
    });

    setEditId(product._id);
    setShowForm(true);
  };

  // Delete Product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await API.delete(`/products/${id}`);
      alert("Product deleted successfully!");
      await fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete product");
    }
  };

  // Search Products
  const filteredProducts = products.filter((product) => {
    const categoryName =
      typeof product.category === "object"
        ? product.category?.name || ""
        : "";

    const q = search.toLowerCase();

    return (
      product.name?.toLowerCase().includes(q) ||
      product.sku?.toLowerCase().includes(q) ||
      categoryName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8 overflow-y-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
              Manage Products
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Add new catalog items, manage prices, SKUs, and stock levels
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={fetchProducts}
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 px-3.5 py-2.5 rounded-xl text-xs font-semibold shadow-sm hover:border-orange-500 transition"
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <button
              onClick={() => {
                setFormData(emptyForm);
                setEditId(null);
                setShowForm(!showForm);
              }}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-orange-500/20 transition"
            >
              {showForm ? <FiX /> : <FiPlus />}
              {showForm ? "Close Form" : "Add Product"}
            </button>
          </div>
        </div>

        {/* Product Form */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <FiBox className="text-orange-500" />
              {editId ? "Edit Product" : "Add New Inventory Product"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                {/* Product Name */}
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Wireless Ergonomic Headphones"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500 bg-white"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selling Price */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Selling Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    placeholder="2499"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                {/* Original Price */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleChange}
                    placeholder="3999"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                {/* Stock */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                    placeholder="50"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                {/* SKU */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    SKU Code
                  </label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    placeholder="ELEC-WNH-001"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500 bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                {/* Featured */}
                <div className="flex items-center gap-3 pt-6">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleChange}
                    className="w-5 h-5 accent-orange-500 rounded"
                  />
                  <label
                    htmlFor="isFeatured"
                    className="text-xs font-bold uppercase text-slate-700 cursor-pointer"
                  >
                    Featured on Home Page
                  </label>
                </div>

                {/* Product Image Upload */}
                <div className="lg:col-span-3">
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Product Image
                  </label>

                  <input
                    type="file"
                    name="image"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleChange}
                    className="w-full text-xs border border-slate-200 rounded-xl p-2.5 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-orange-50 file:text-orange-600 hover:file:bg-orange-100"
                  />

                  {formData.image && (
                    <p className="text-xs text-green-600 mt-2">
                      Selected: {formData.image.name}
                    </p>
                  )}

                  {editId && !formData.image && (
                    <p className="text-xs text-slate-400 mt-2">
                      Select a new image only if you want to replace the existing image.
                    </p>
                  )}

                  <p className="text-[11px] text-slate-400 mt-2">
                    Supported formats: JPG, PNG, WEBP (Maximum 5 MB)
                  </p>
                </div>

                {/* Description */}
                <div className="lg:col-span-3">
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Full Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Enter detailed technical specs and selling points..."
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none focus:border-orange-500 resize-none"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitLoading}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl text-xs transition disabled:opacity-50"
                >
                  {submitLoading
                    ? "Saving..."
                    : editId
                    ? "Update Product"
                    : "Save Product"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditId(null);
                    setFormData(emptyForm);
                  }}
                  className="bg-slate-200 text-slate-700 px-6 py-3 rounded-xl text-xs font-semibold hover:bg-slate-300 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 mb-6">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter products by title, SKU, or department..."
              className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-500"
            />
            <FiSearch className="absolute left-4 top-3.5 text-slate-400" />
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[850px]">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">SKU</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProducts.map((p) => {
                  const catName =
                    typeof p.category === "object"
                      ? p.category?.name
                      : "General";

                  return (
                    <tr
                      key={p._id}
                      className="hover:bg-slate-50/60 transition"
                    >
                      <td className="p-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gray-50 border border-slate-200 shrink-0 p-1 flex items-center justify-center overflow-hidden">
                          <img
                            src={p.image || "https://placehold.co/100"}
                            alt={p.name}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 truncate max-w-xs">
                            {p.name}
                          </p>
                          <p className="text-xs text-slate-400 truncate max-w-xs">
                            {p.description}
                          </p>
                        </div>
                      </td>

                      <td className="p-4 text-xs font-mono text-slate-500">
                        {p.sku || "-"}
                      </td>

                      <td className="p-4">
                        <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                          {catName}
                        </span>
                      </td>

                      <td className="p-4 font-bold text-slate-900">
                        ₹{p.price?.toLocaleString("en-IN")}
                      </td>

                      <td className="p-4">
                        <span
                          className={`font-bold text-xs px-2.5 py-1 rounded-full ${
                            p.stock <= 0
                              ? "bg-red-100 text-red-700"
                              : p.stock <= 5
                              ? "bg-amber-100 text-amber-700"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {p.stock} units
                        </span>
                      </td>

                      <td className="p-4">
                        <span
                          className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded ${
                            p.status === "active"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEdit(p)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="Edit"
                          >
                            <FiEdit2 />
                          </button>

                          <button
                            onClick={() => handleDelete(p._id)}
                            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="p-8 text-center text-slate-400 text-sm"
                    >
                      No products matching query.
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

export default ManageProducts;
