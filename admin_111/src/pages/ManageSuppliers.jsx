import React, { useState, useEffect } from "react";
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiTruck,
  FiX,
  FiRefreshCw,
  FiPhone,
  FiMail,
  FiMapPin
} from "react-icons/fi";
import AdminSidebar from "../components/admin/AdminSidebar";
import API from "../api/axios";

const ManageSuppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    status: "active"
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/suppliers");
      if (res.data?.success) {
        setSuppliers(res.data.suppliers || []);
      }
    } catch (err) {
      console.error("Suppliers fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      alert("Supplier name and phone are required.");
      return;
    }

    try {
      setSubmitLoading(true);
      if (editingId) {
        await API.put(`/suppliers/${editingId}`, form);
        alert("Supplier updated successfully!");
      } else {
        await API.post("/suppliers", form);
        alert("Supplier registered successfully!");
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      fetchSuppliers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save supplier");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (sup) => {
    setForm({
      name: sup.name,
      email: sup.email || "",
      phone: sup.phone || "",
      company: sup.company || "",
      address: sup.address || "",
      city: sup.city || "",
      state: sup.state || "",
      pincode: sup.pincode || "",
      status: sup.status || "active"
    });
    setEditingId(sup._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this supplier?")) return;

    try {
      const res = await API.delete(`/suppliers/${id}`);
      if (res.data?.success) {
        alert("Supplier removed successfully!");
        fetchSuppliers();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete supplier");
    }
  };

  const filteredSuppliers = suppliers.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.company?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q) ||
      s.phone?.includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
              Manage Authorized Suppliers
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Maintain supply chain partners, merchant contacts, and logistics contracts
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={fetchSuppliers}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 px-3.5 py-2.5 rounded-xl text-xs font-semibold shadow-sm hover:border-orange-500 transition"
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh
            </button>

            <button
              onClick={() => {
                setForm(emptyForm);
                setEditingId(null);
                setShowForm(!showForm);
              }}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-orange-500/20 transition"
            >
              {showForm ? <FiX /> : <FiPlus />} {showForm ? "Close Form" : "Add Supplier"}
            </button>
          </div>
        </div>

        {/* Form Modal / Section */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <FiTruck className="text-orange-500" />
              {editingId ? "Edit Supplier Record" : "Register New Supplier Partner"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Ramesh Shah"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Company / Trade Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="e.g. Apex Electronics Ltd"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 00000"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="supplier@company.com"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Ahmedabad"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500 bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Full Warehouse / Billing Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Warehouse #14, Industrial Estate Phase 2"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitLoading}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition disabled:opacity-50"
                >
                  {submitLoading ? "Saving..." : editingId ? "Update Supplier" : "Register Supplier"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                  className="bg-slate-200 text-slate-700 px-6 py-2.5 rounded-xl text-xs font-semibold hover:bg-slate-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 mb-6">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search supplier by name, company, email, phone..."
              className="w-full border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-sm outline-none focus:border-orange-500"
            />
            <FiSearch className="absolute left-4 top-3 text-slate-400" />
          </div>
        </div>

        {/* Suppliers Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="p-4">Supplier & Company</th>
                  <th className="p-4">Contact Info</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredSuppliers.map((s) => (
                  <tr key={s._id} className="hover:bg-slate-50/60 transition">
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{s.name}</p>
                      <p className="text-xs text-orange-600 font-semibold mt-0.5">
                        {s.company || "Independent Supplier"}
                      </p>
                    </td>

                    <td className="p-4 text-xs space-y-1">
                      <p className="text-slate-800 font-semibold flex items-center gap-1.5">
                        <FiPhone size={12} className="text-slate-400" /> {s.phone}
                      </p>
                      {s.email && (
                        <p className="text-slate-500 flex items-center gap-1.5">
                          <FiMail size={12} className="text-slate-400" /> {s.email}
                        </p>
                      )}
                    </td>

                    <td className="p-4 text-xs text-slate-600 max-w-xs">
                      <p className="truncate flex items-center gap-1">
                        <FiMapPin size={12} className="text-slate-400 shrink-0" />
                        {s.address || s.city || "-"}
                      </p>
                    </td>

                    <td className="p-4">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          s.status === "active"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(s)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="Edit"
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          onClick={() => handleDelete(s._id)}
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredSuppliers.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-400 text-sm">
                      No suppliers registered yet.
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

export default ManageSuppliers;
