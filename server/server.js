const express = require("express");
const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares FIRST
app.use(cors());
app.use(express.json());

// Routes AFTER middlewares
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.send("🚛 TransitOps Backend Running Successfully...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});