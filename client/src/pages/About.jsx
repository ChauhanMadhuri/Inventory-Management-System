
import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gray-900 text-white px-6 md:px-16 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-orange-400 font-semibold tracking-widest mb-4">
            ABOUT OUR STORE
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Welcome to <span className="text-orange-500">InventoryStore.</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-8">
            Your trusted destination for quality products, great deals
            and a smooth online shopping experience.
          </p>

          <Link
            to="/Product"
            className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-semibold transition"
          >
            Explore Products
          </Link>
        </div>
      </section>

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-orange-500 font-semibold mb-3">
              WHO WE ARE
            </p>

            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Making Shopping Simple and Convenient
            </h2>

            <p className="text-gray-600 leading-8 mb-4">
              InventoryStore is an online shopping platform designed
              to make product browsing and purchasing simple and convenient.
            </p>

            <p className="text-gray-600 leading-8">
              We bring different product categories together in one place,
              helping customers explore products, discover offers and
              enjoy a comfortable shopping experience.
            </p>
          </div>

          <div className="bg-orange-100 rounded-2xl p-10 flex items-center justify-center min-h-[300px]">
            <div className="text-center">
              <span className="text-8xl">🛍️</span>
              <h3 className="text-2xl font-bold text-gray-800 mt-5">
                InventoryStore.
              </h3>
              <p className="text-gray-600 mt-2">
                Your Shopping Partner
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Our Categories */}
      <section className="bg-white py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold mb-3">
              WHAT WE OFFER
            </p>

            <h2 className="text-3xl font-bold text-gray-800">
              Explore Our Categories
            </h2>

            <p className="text-gray-500 mt-3">
              Find different products according to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition">
              <div className="text-6xl mb-5">💻</div>
              <h3 className="text-xl font-bold text-gray-800">
                Electronics
              </h3>
              <p className="text-gray-500 mt-3 leading-7">
                Explore electronic products and useful gadgets.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition">
              <div className="text-6xl mb-5">👕</div>
              <h3 className="text-xl font-bold text-gray-800">
                Fashion
              </h3>
              <p className="text-gray-500 mt-3 leading-7">
                Discover clothes, footwear and fashion accessories.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition">
              <div className="text-6xl mb-5">🛒</div>
              <h3 className="text-xl font-bold text-gray-800">
                Grocery
              </h3>
              <p className="text-gray-500 mt-3 leading-7">
                Find everyday essentials and grocery products.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-16">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold mb-3">
            WHY CHOOSE US
          </p>

          <h2 className="text-3xl font-bold text-gray-800">
            A Better Shopping Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-7 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="font-bold text-gray-800 text-lg">
              Quality Products
            </h3>
            <p className="text-gray-500 text-sm mt-3 leading-6">
              Explore products across different categories.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="font-bold text-gray-800 text-lg">
              Great Offers
            </h3>
            <p className="text-gray-500 text-sm mt-3 leading-6">
              Discover exciting discounts and special deals.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-4xl mb-4">🛒</div>
            <h3 className="font-bold text-gray-800 text-lg">
              Easy Shopping
            </h3>
            <p className="text-gray-500 text-sm mt-3 leading-6">
              Browse and manage your shopping cart easily.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-4xl mb-4">📦</div>
            <h3 className="font-bold text-gray-800 text-lg">
              Order Tracking
            </h3>
            <p className="text-gray-500 text-sm mt-3 leading-6">
              Keep track of your orders and their status.
            </p>
          </div>

        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-orange-50 py-16 px-6 md:px-16">
        <div className="max-w-4xl mx-auto text-center">

          <p className="text-orange-500 font-semibold mb-3">
            OUR MISSION
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Making Every Shopping Experience Better
          </h2>

          <p className="text-gray-600 text-lg leading-8">
            Our mission is to provide customers with a convenient
            online shopping platform where they can explore products,
            find useful deals and enjoy a simple purchasing experience.
          </p>

        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-gray-900 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">
          Ready to Start Shopping?
        </h2>

        <p className="text-gray-300 mt-4">
          Explore our products and discover something you love.
        </p>

        <Link
          to="/Product"
          className="inline-block mt-7 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition"
        >
          Shop Now
        </Link>
      </section>

    </div>
  );
};

export default About;
