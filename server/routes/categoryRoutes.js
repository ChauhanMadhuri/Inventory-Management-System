const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const {
  getCategories,
  getCategoryById,
  addCategory,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// Image Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname.replace(/\s+/g, "-");
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

// Public routes
router.get("/", getCategories);
router.get("/:id", getCategoryById);

// Admin protected routes
router.post("/", verifyToken, isAdmin, upload.single("image"), addCategory);
router.put("/:id", verifyToken, isAdmin, upload.single("image"), updateCategory);
router.delete("/:id", verifyToken, isAdmin, deleteCategory);

module.exports = router;
