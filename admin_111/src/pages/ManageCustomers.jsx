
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
  FiUser,
} from "react-icons/fi";

const ManageCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Fetch Customers
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/customers");

      setCustomers(response.data.customers || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load customers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Search Customers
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

  // Format Registration Date
  const formatDate = (date) => {
    if (!date) return "N/A";

    const formattedDate = new Date(date);

    if (isNaN(formattedDate.getTime())) return "N/A";

    return formattedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="flex min-h-screen bg-white">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="min-w-0 flex-1 bg-slate-50 p-4 sm:p-6 lg:p-8">

        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="mb-2 text-sm font-semibold text-orange-600">
              ADMIN / CUSTOMERS
            </p>

            <h1 className="text-2xl font-bold text-black sm:text-3xl">
              Manage Customers
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage and view all registered customers.
            </p>
          </div>

          <button
            onClick={fetchCustomers}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

        </div>

        {/* Customer Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="rounded-xl bg-orange-100 p-4 text-orange-600">
              <FiUsers size={27} />
            </div>

            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Registered Customers
              </p>

              <h2 className="mt-1 text-3xl font-bold text-black">
                {customers.length}
              </h2>
            </div>

          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="rounded-xl bg-slate-100 p-4 text-slate-800">
              <FiUser size={27} />
            </div>

            <div>
              <p className="text-sm font-medium text-slate-500">
                Search Results
              </p>

              <h2 className="mt-1 text-3xl font-bold text-black">
                {filteredCustomers.length}
              </h2>
            </div>

          </div>

        </div>

        {/* Search Section */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="font-bold text-black">
                Customer List
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                All registered customer details
              </p>
            </div>

            <div className="flex w-full items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 sm:w-80">
              <FiSearch className="shrink-0 text-orange-500" size={19} />

              <input
                type="text"
                placeholder="Search name, email or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm text-black outline-none placeholder:text-slate-400"
              />

            </div>

          </div>

        </div>

        {/* Customer Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-bold text-black">
              Registered Customers
            </h2>
          </div>

          {loading ? (

            <div className="p-12 text-center">
              <FiRefreshCw className="mx-auto mb-3 animate-spin text-orange-500" size={28} />
              <p className="text-sm text-slate-500">
                Loading customers...
              </p>
            </div>

          ) : error ? (

            <div className="p-10 text-center">
              <p className="mb-4 text-sm text-red-500">
                {error}
              </p>

              <button
                onClick={fetchCustomers}
                className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Try Again
              </button>
            </div>

          ) : filteredCustomers.length === 0 ? (

            <div className="p-12 text-center">
              <FiUsers className="mx-auto mb-3 text-slate-300" size={40} />

              <h3 className="font-semibold text-black">
                No Customers Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {search
                  ? "Try searching with another keyword."
                  : "No customers have registered yet."}
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[750px] text-left">

                <thead className="bg-black text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-4">No.</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Email Address</th>
                    <th className="px-5 py-4">Phone</th>
                    <th className="px-5 py-4">Registration Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {filteredCustomers.map((customer, index) => {

                    const name =
                      customer.name || customer.fullname || "Customer";

                    return (
                      <tr
                        key={customer._id || index}
                        className="transition hover:bg-orange-50/50"
                      >

                        <td className="px-5 py-4 text-sm text-slate-500">
                          {index + 1}
                        </td>

                        {/* Customer Name */}
                        <td className="px-5 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold uppercase text-orange-600">
                              {name.charAt(0)}
                            </div>

                            <span className="text-sm font-semibold text-black">
                              {name}
                            </span>

                          </div>

                        </td>

                        {/* Email */}
                        <td className="px-5 py-4 text-sm text-slate-600">

                          <span className="flex items-center gap-2">
                            <FiMail className="text-orange-500" />
                            {customer.email || "N/A"}
                          </span>

                        </td>

                        {/* Phone */}
                        <td className="px-5 py-4 text-sm text-slate-600">

                          <span className="flex items-center gap-2">
                            <FiPhone className="text-orange-500" />
                            {customer.phone || "N/A"}
                          </span>

                        </td>

                        {/* Registration Date */}
                        <td className="px-5 py-4 text-sm text-slate-600">

                          <span className="flex items-center gap-2">
                            <FiCalendar className="text-orange-500" />
                            {formatDate(customer.createdAt)}
                          </span>

                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* Footer Information */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">

          <p>
            Showing{" "}
            <span className="font-semibold text-black">
              {filteredCustomers.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-black">
              {customers.length}
            </span>{" "}
            customers
          </p>

          <p>
            InventoryStore Admin Panel
          </p>

        </div>

      </main>

    </div>
  );
};

export default ManageCustomers;
