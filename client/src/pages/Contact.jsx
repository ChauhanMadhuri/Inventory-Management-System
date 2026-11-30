import React, { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import API from "../api/axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    try {
      setLoading(true);
      const res = await API.post("/contact", formData);
      if (res.data?.success) {
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: ""
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to send message. Please try again or message via WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const openWhatsApp = () => {
    const text = `Hello InventoryStore Support! My Name is ${formData.name || "Customer"}. Inquiring regarding: ${formData.subject || "General inquiry"}. Message: ${formData.message || "Hello!"}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6900] bg-orange-100/70 px-3.5 py-1 rounded-full">
            WE ARE HERE TO HELP
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">
            Contact Customer Support
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Have questions about inventory availability, order delivery, or business partnerships? Send us a message anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl">
            <div>
              <h2 className="text-2xl font-bold mb-3">Support Info</h2>
              <p className="text-slate-400 text-xs leading-relaxed mb-8">
                Our support team is responsive and dedicated to assisting you with order tracking, catalog requests, and queries.
              </p>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#FF6900] flex items-center justify-center shrink-0 text-lg border border-orange-500/20">
                    <FiPhone />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="font-semibold text-white mt-0.5">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#FF6900] flex items-center justify-center shrink-0 text-lg border border-orange-500/20">
                    <FiMail />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="font-semibold text-white mt-0.5">support@inventorystore.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#FF6900] flex items-center justify-center shrink-0 text-lg border border-orange-500/20">
                    <FiMapPin />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Headquarters</p>
                    <p className="font-semibold text-white mt-0.5">Ahmedabad, Gujarat, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#FF6900] flex items-center justify-center shrink-0 text-lg border border-orange-500/20">
                    <FiClock />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Operating Hours</p>
                    <p className="font-semibold text-white mt-0.5">Monday - Saturday: 9 AM - 6 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-800">
              <button
                type="button"
                onClick={openWhatsApp}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs transition"
              >
                <FaWhatsapp className="text-base" /> Chat on WhatsApp Directly
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Direct Message</h2>
            <p className="text-gray-500 text-xs mb-8">
              Messages are saved directly into our customer service database for rapid follow-up.
            </p>

            {success && (
              <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-sm">
                <FiCheckCircle className="text-emerald-600 text-xl shrink-0" />
                <div>
                  <p className="font-bold">Message sent successfully!</p>
                  <p className="text-xs text-emerald-700">Thank you for reaching out. We will get back to you shortly.</p>
                </div>
              </div>
            )}

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-2xl text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. John Doe"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="e.g. john@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Question about order #1234"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#FF6900]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 mb-1.5">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="How can we assist you today? Please share full details..."
                  className="w-full border border-gray-200 rounded-xl p-4 text-sm outline-none focus:border-[#FF6900] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-[#FF6900] hover:bg-orange-600 text-white font-bold py-3.5 px-8 rounded-xl transition duration-200 shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <FiSend /> {loading ? "Sending Message..." : "Submit Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
