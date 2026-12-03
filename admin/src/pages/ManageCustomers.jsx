
import React, { useEffect, useState } from "react";
import API from "../api/axios";
import AdminSidebar from "../components/admin/AdminSidebar";
import {
  FiUsers,
  FiSearch,
  FiRefreshCw,
  FiMail,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";

const ManageCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/customers");

      setCustomers(response.data.customers || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load customers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) => {
    const name = customer.name || customer.fullname || "";
    const email = customer.email || "";
    const phone = customer.phone || "";

    const value = search.toLowerCase();

    return (
      name.toLowerCase().includes(value) ||
      email.toLowerCase().includes(value) ||
      phone.toLowerCase().includes(value)
    );
  });

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <AdminSidebar />
      <main className="min-w-0 flex-1 p-4 sm:p-5 md:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Manage Customers
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View all registered customers.
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {/* Customer Count */}
      <div className="mb-6 flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="rounded-xl bg-blue-100 p-4 text-blue-600">
          <FiUsers size={25} />
        </div>

        <div>
          <p className="text-sm text-slate-500">
            Total Registered Customers
          </p>
          <h2 className="text-2xl font-bold text-slate-800">
            {customers.length}
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <FiSearch className="text-slate-400" size={20} />

        <input
          type="text"
          placeholder="Search name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 outline-none"
        />
      </div>

      {/* Customers Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {loading ? (
          <div className="p-10 text-center text-slate-500">
            Loading customers...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-500">
            {error}
            <button
              onClick={fetchCustomers}
              className="ml-2 font-semibold underline"
            >
              Try Again
            </button>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="p-10 text-center text-slate-500">
            No customers found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">

              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">No.</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Registration Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredCustomers.map((customer, index) => (
                  <tr
                    key={customer._id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                          {(customer.name || customer.fullname || "C")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <span className="text-sm font-semibold text-slate-800">
                          {customer.name || customer.fullname || "N/A"}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      <span className="flex items-center gap-2">
                        <FiMail className="text-slate-400" />
                        {customer.email || "N/A"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      <span className="flex items-center gap-2">
                        <FiPhone className="text-slate-400" />
                        {customer.phone || "N/A"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      <span className="flex items-center gap-2">
                        <FiCalendar className="text-slate-400" />
                        {formatDate(customer.createdAt)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Showing {filteredCustomers.length} of {customers.length} customers
      </p>
      </main>
    </div>
  );
};

export default ManageCustomers;
