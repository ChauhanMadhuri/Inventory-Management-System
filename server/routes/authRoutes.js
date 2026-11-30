const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getMe
} = require("../controllers/authController");
const { verifyToken } = require("../middleware/authMiddleware");

// User Registration API
router.post("/register", registerUser);

// User Login API
router.post("/login", loginUser);

// Get Current User
router.get("/me", verifyToken, getMe);

module.exports = router;
