
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================
// Register Customer
// ===============================
const registerUser = async (req, res) => {
  try {
    const { fullname, email, password, phone } = req.body;

    // Check Required Fields
    if (!fullname || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    // Check Password Length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters"
      });
    }

    // Check Existing Email
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create New User
    const user = await User.create({
      name: fullname.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      phone,
      role: "customer"
    });

    // Success Response
    res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Registration Error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ===============================
// Login Admin / Customer
// ===============================
const loginUser = async (req, res) => {
  try {
    const { email, password, expectedRole } = req.body;

    // Check Required Fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter email and password"
      });
    }

    // Find User
    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Check Active Account
    if (user.isActive === false) {
      return res.status(401).json({
        success: false,
        message: "Your account is inactive"
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Enforce panel role when expectedRole is specified
    if (expectedRole && user.role !== expectedRole) {
      const roleMessage =
        expectedRole === "admin"
          ? "Access denied. Only Admins can log in to the Admin Panel."
          : "Access denied. Only Customers can log in to the Customer Panel.";
      return res.status(403).json({
        success: false,
        message: roleMessage
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // Success Response
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Login Error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ===============================
// Get Current User Profile
// ===============================
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ===============================
// Export Functions
// ===============================
module.exports = {
  registerUser,
  loginUser,
  getMe
};
