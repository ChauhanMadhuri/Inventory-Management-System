const express = require("express");
const router = express.Router();
const {
  getStockLogs,
  adjustStock,
  getStockSummary
} = require("../controllers/stockController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// Admin protected routes
router.use(verifyToken, isAdmin);

router.get("/", getStockLogs);
router.post("/adjust", adjustStock);
router.get("/summary", getStockSummary);

module.exports = router;
