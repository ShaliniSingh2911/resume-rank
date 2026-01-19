console.log("🔥 authRoutes.js file loaded");

const express = require("express");
const router = express.Router();

const { signup, login } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

// 🔍 Logging middleware (for debugging)
router.use((req, res, next) => {
  console.log("AUTH ROUTE HIT:", req.method, req.originalUrl);
  next();
});

// 📝 Signup
router.post("/signup", signup);

// 🔐 Login
router.post("/login", login);

// 🔒 Protected profile route
router.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Profile accessed successfully",
    user: req.user,
  });
});

module.exports = router;
