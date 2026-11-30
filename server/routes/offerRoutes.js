const express = require("express");
const router = express.Router();
const {
  getOffers,
  validateCoupon,
  addOffer,
  updateOffer,
  deleteOffer
} = require("../controllers/offerController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getOffers);
router.post("/validate", validateCoupon);

// Admin protected routes
router.post("/", verifyToken, isAdmin, addOffer);
router.put("/:id", verifyToken, isAdmin, updateOffer);
router.delete("/:id", verifyToken, isAdmin, deleteOffer);

module.exports = router;
