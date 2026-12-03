
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";

// Admin Pages
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ManageProducts from "./pages/ManageProducts";
import ManageCategory from "./pages/ManageCategory";
import ManageOrders from "./pages/ManageOrders";
import ManageStock from "./pages/ManageStock";
import ManageSuppliers from "./pages/ManageSuppliers";
import ManageCustomers from "./pages/ManageCustomers";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Admin Login */}
          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          {/* Dashboard */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requireAdmin>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Products */}
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute requireAdmin>
                <ManageProducts />
              </ProtectedRoute>
            }
          />

          {/* Categories */}
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute requireAdmin>
                <ManageCategory />
              </ProtectedRoute>
            }
          />

          {/* Orders */}
          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute requireAdmin>
                <ManageOrders />
              </ProtectedRoute>
            }
          />

          {/* Stock */}
          <Route
            path="/admin/stock"
            element={
              <ProtectedRoute requireAdmin>
                <ManageStock />
              </ProtectedRoute>
            }
          />

          {/* Suppliers */}
          <Route
            path="/admin/suppliers"
            element={
              <ProtectedRoute requireAdmin>
                <ManageSuppliers />
              </ProtectedRoute>
            }
          />

          {/* Customers */}
          <Route
            path="/admin/customers"
            element={
              <ProtectedRoute requireAdmin>
                <ManageCustomers />
              </ProtectedRoute>
            }
          />

          {/* Default Routes */}
          <Route
            path="/"
            element={<Navigate to="/admin/login" replace />}
          />

          <Route
            path="*"
            element={<Navigate to="/admin/login" replace />}
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
