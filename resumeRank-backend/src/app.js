const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const aiRoutes = require("./routes/aiRoutes"); // 🤖 AI ROUTES

const app = express();

console.log("Backend routes loaded");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/ai", aiRoutes); // 🤖 REGISTER AI ROUTES

// Test routes
app.get("/ping", (req, res) => {
  res.send("APP.JS IS WORKING");
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

module.exports = app;
