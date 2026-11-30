
const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getRecentOrders,
  getAllCustomers
} = require("../controllers/adminController");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// Protect all admin routes
router.use(verifyToken, isAdmin);

router.get("/dashboard", getDashboardStats);
router.get("/orders/recent", getRecentOrders);

// Get all registered customers
router.get("/customers", getAllCustomers);

module.exports = router;
