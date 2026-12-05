
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Providers
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";


import ProtectedRoute from "./components/common/ProtectedRoute";

// Client Components
import Navbar from "./components/Navbar";
import ClientFooter from "./components/Footer";

// Client Pages
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Product from "./pages/Product";
import ProductDetail from "./pages/ProductDetail";
import Category from "./pages/Category";
import Offers from "./pages/Offers";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";

// Client Layout
const ClientLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">{children}</div>
      <ClientFooter />
    </div>
  );
};

function App() {
  return (
    
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              {/* CUSTOMER PANEL ROUTES */}

              <Route
                path="/"
                element={
                  <ClientLayout>
                    <Home />
                  </ClientLayout>
                }
              />

              {/* Login & Register */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/product"
                element={
                  <ClientLayout>
                    <Product />
                  </ClientLayout>
                }
              />

              <Route
                path="/product/:id"
                element={
                  <ClientLayout>
                    <ProductDetail />
                  </ClientLayout>
                }
              />

              <Route
                path="/category"
                element={
                  <ClientLayout>
                    <Category />
                  </ClientLayout>
                }
              />

              <Route
                path="/offers"
                element={
                  <ClientLayout>
                    <Offers />
                  </ClientLayout>
                }
              />

              <Route
                path="/about"
                element={
                  <ClientLayout>
                    <About />
                  </ClientLayout>
                }
              />

              <Route
                path="/contact"
                element={
                  <ClientLayout>
                    <Contact />
                  </ClientLayout>
                }
              />

              <Route
                path="/cart"
                element={
                  <ClientLayout>
                    <Cart />
                  </ClientLayout>
                }
              />

              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <ClientLayout>
                      <Checkout />
                    </ClientLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <ClientLayout>
                      <MyOrders />
                    </ClientLayout>
                  </ProtectedRoute>
                }
              />

              {/* Backwards Compatibility */}
              <Route
                path="/track-order"
                element={<Navigate to="/orders" replace />}
              />

              <Route
                path="/products"
                element={<Navigate to="/product" replace />}
              />

              <Route
                path="/categories"
                element={<Navigate to="/category" replace />}
              />

              {/* Catch All */}
              <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>

  );
}

export default App;
