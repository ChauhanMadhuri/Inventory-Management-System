const express = require("express");
const router = express.Router();
const {
  submitContact,
  getContacts,
  updateContactStatus,
  deleteContact
} = require("../controllers/contactController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// Public contact submission
router.post("/", submitContact);

// Admin message management
router.get("/", verifyToken, isAdmin, getContacts);
router.put("/:id/status", verifyToken, isAdmin, updateContactStatus);
router.delete("/:id", verifyToken, isAdmin, deleteContact);

module.exports = router;
