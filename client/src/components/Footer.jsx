import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGithub
} from "react-icons/fa";

const ClientFooter = () => {
  return (
    <footer className="bg-[#FFF7ED] text-[#111827] border-t border-orange-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h2 className="text-xl font-bold mb-3">
              Inventory<span className="text-[#FF6900]">Store.</span>
            </h2>

            <p className="text-xs text-gray-600 leading-6 mb-4">
              Discover quality products at the best prices. Enjoy a simple, transparent, and smooth shopping experience.
            </p>

            <div className="flex gap-3 text-sm text-gray-600">
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:text-[#FF6900] cursor-pointer transition">
                <FaFacebookF />
              </span>
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:text-[#FF6900] cursor-pointer transition">
                <FaInstagram />
              </span>
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:text-[#FF6900] cursor-pointer transition">
                <FaTwitter />
              </span>
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:text-[#FF6900] cursor-pointer transition">
                <FaGithub />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-gray-900">Quick Links</h3>

            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><Link to="/" className="hover:text-[#FF6900] transition">Home</Link></li>
              <li><Link to="/product" className="hover:text-[#FF6900] transition">All Products</Link></li>
              <li><Link to="/category" className="hover:text-[#FF6900] transition">Categories</Link></li>
              <li><Link to="/offers" className="hover:text-[#FF6900] transition">Deals & Offers</Link></li>
              <li><Link to="/about" className="hover:text-[#FF6900] transition">About Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-gray-900">Customer Support</h3>

            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><Link to="/contact" className="hover:text-[#FF6900] transition">Contact Us</Link></li>
              <li><Link to="/orders" className="hover:text-[#FF6900] transition">Track Orders</Link></li>
              <li><Link to="/cart" className="hover:text-[#FF6900] transition">Shopping Cart</Link></li>
              <li><Link to="/admin/login" className="hover:text-[#FF6900] transition">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-gray-900">Get In Touch</h3>

            <ul className="space-y-3 text-xs text-gray-600">
              <li>✉️ support@inventorystore.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 Ahmedabad, Gujarat, India</li>
              <li>🕒 Mon - Sat: 9:00 AM - 6:00 PM</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-white border-t border-orange-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            © 2026 InventoryStore. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-500">
            Designed for a better shopping & inventory experience.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default ClientFooter;
