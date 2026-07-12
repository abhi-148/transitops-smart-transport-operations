const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const driverRoutes = require("./routes/driverRoutes");
const tripRoutes = require("./routes/tripRoutes");
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const reportRoutes = require("./routes/reportRoutes");
const fuelRoutes = require("./routes/fuelRoutes");
const emailRoutes = require("./routes/emailRoutes");
const documentRoutes = require("./routes/documentRoutes");

const app = express();

// ====================
// Middlewares
// ====================
app.use(cors());
app.use(express.json());

// Static Upload Folder
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ====================
// API Routes
// ====================
app.use("/api/auth", authRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/vehicles", vehicleRoutes);

app.use("/api/drivers", driverRoutes);

app.use("/api/trips", tripRoutes);

app.use("/api/maintenance", maintenanceRoutes);

app.use("/api/expenses", expenseRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/fuel", fuelRoutes);

app.use("/api/email", emailRoutes);

app.use("/api/documents", documentRoutes);

// ====================
// Home
// ====================
app.get("/", (req, res) => {
  res.send("🚛 TransitOps Backend Running Successfully...");
});

// ====================
// Start Server
// ====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});