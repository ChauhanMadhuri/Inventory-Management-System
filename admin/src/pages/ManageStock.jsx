import React, { useState, useEffect } from "react";
import {
  FiActivity,
  FiPlusCircle,
  FiMinusCircle,
  FiRefreshCw
} from "react-icons/fi";

import AdminSidebar from "../components/admin/AdminSidebar";
import API from "../api/axios";

const ManageStock = () => {
  const [summary, setSummary] = useState(null);
  const [logs, setLogs] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    product: "",
    supplier: "",
    quantity: "",
    type: "IN",
    note: ""
  });

  useEffect(() => {
    fetchStockData();
  }, []);

  const fetchStockData = async () => {
    try {
      setLoading(true);
      const [sumRes, logsRes, prodRes, supRes] = await Promise.all([
        API.get("/stock/summary"),
        API.get("/stock"),
        API.get("/products"),
        API.get("/suppliers")
      ]);

      if (sumRes.data?.success) setSummary(sumRes.data.summary);
      if (logsRes.data?.success) setLogs(logsRes.data.logs || []);
      if (prodRes.data?.success) setProducts(prodRes.data.products || []);
      if (supRes.data?.success) setSuppliers(supRes.data.suppliers || []);
    } catch (err) {
      console.error("Stock fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdjustStock = async (e) => {
    e.preventDefault();

    if (!form.product || !form.quantity || Number(form.quantity) <= 0) {
      alert("Please select a product and enter a positive quantity.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await API.post("/stock/adjust", {
        product: form.product,
        supplier: form.supplier || undefined,
        quantity: Number(form.quantity),
        type: form.type,
        note: form.note.trim()
      });

      if (res.data?.success) {
        alert(res.data.message || "Stock adjusted successfully!");
        setForm({
          product: "",
          supplier: "",
          quantity: "",
          type: "IN",
          note: ""
        });
        fetchStockData();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to adjust stock");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
              Inventory & Stock Management
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Record warehouse inbound shipments, outbound stock movements, and inventory auditing
            </p>
          </div>

          <button
            onClick={fetchStockData}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm hover:border-orange-500 transition"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <p className="text-xs uppercase font-bold text-slate-400">Total Warehouse Stock</p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
              {(summary?.totalItems || 0).toLocaleString("en-IN")} units
            </h3>
            <p className="text-xs text-slate-500 mt-2">
              Across {summary?.totalProducts || 0} unique SKUs
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <p className="text-xs uppercase font-bold text-slate-400">Inventory Valuation</p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-emerald-600 mt-2">
              ₹{(summary?.totalInventoryValue || 0).toLocaleString("en-IN")}
            </h3>
            <p className="text-xs text-slate-500 mt-2">Total asset selling value</p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <p className="text-xs uppercase font-bold text-slate-400">Low Stock Alert</p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-amber-600 mt-2">
              {summary?.lowStockCount || 0}
            </h3>
            <p className="text-xs text-amber-600 font-semibold mt-2">Stock ≤ 5 units</p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <p className="text-xs uppercase font-bold text-slate-400">Out of Stock</p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mt-2">
              {summary?.outOfStockCount || 0}
            </h3>
            <p className="text-xs text-rose-600 font-semibold mt-2">Immediate reorder needed</p>
          </div>
        </div>

        {/* Stock Adjustment Form */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FiActivity className="text-orange-500" />
            Adjust Inventory Stock Level (IN / OUT)
          </h2>

          <form onSubmit={handleAdjustStock} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Product */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Select Product *
                </label>
                <select
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500 bg-white"
                >
                  <option value="">Select a product to adjust</option>
                  {products.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name} (Current Stock: {p.stock})
                    </option>
                  ))}
                </select>
              </div>

              {/* Movement Type */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Adjustment Type *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, type: "IN" })}
                    className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                      form.type === "IN"
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <FiPlusCircle /> Stock IN (+)
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, type: "OUT" })}
                    className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                      form.type === "OUT"
                        ? "bg-rose-500 text-white border-rose-500"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <FiMinusCircle /> Stock OUT (-)
                  </button>
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Quantity *
                </label>
                <input
                  type="number"
                  min="1"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 25"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-orange-500"
                />
              </div>

              {/* Supplier */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Supplier / Vendor (Optional)
                </label>
                <select
                  name="supplier"
                  value={form.supplier}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500 bg-white"
                >
                  <option value="">No supplier specified / Internal adjustment</option>
                  {suppliers.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name} ({s.company || "Independent"})
                    </option>
                  ))}
                </select>
              </div>

              {/* Note */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Adjustment Reason / Reference Note
                </label>
                <input
                  type="text"
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  placeholder="e.g. Shipment received via Invoice #9981"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3 rounded-xl text-xs transition duration-200 shadow-md shadow-orange-500/20 disabled:opacity-50"
            >
              {submitting ? "Recording Movement..." : "Confirm & Apply Stock Adjustment"}
            </button>
          </form>
        </div>

        {/* Stock Transaction History */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-lg">Stock Movement Audit Trail</h3>
            <span className="text-xs font-semibold text-slate-500">
              Showing latest {logs.length} transactions
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[750px]">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="p-4">Date & Time</th>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Supplier / Vendor</th>
                  <th className="p-4">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-slate-50/60 transition">
                    <td className="p-4 text-xs text-slate-500">
                      {new Date(log.createdAt).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </td>

                    <td className="p-4 font-bold text-slate-800">
                      {log.product?.name || "Product"}
                    </td>

                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full ${
                          log.type === "IN"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {log.type === "IN" ? "+ STOCK IN" : "- STOCK OUT"}
                      </span>
                    </td>

                    <td className="p-4 font-bold text-slate-900">
                      {log.quantity} units
                    </td>

                    <td className="p-4 text-xs text-slate-600">
                      {log.supplier?.name ? `${log.supplier.name} (${log.supplier.company || ""})` : "-"}
                    </td>

                    <td className="p-4 text-xs text-slate-500 max-w-xs truncate">
                      {log.note || "-"}
                    </td>
                  </tr>
                ))}

                {logs.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-400 text-sm">
                      No stock movement transactions recorded yet.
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

export default ManageStock;
