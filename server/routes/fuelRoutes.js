const express = require("express");

const router = express.Router();

const auth = require("../middlewares/authMiddleware");

const controller = require("../controllers/fuelController");

// GET ALL FUEL LOGS
router.get("/", auth, controller.getFuelLogs);

// ADD FUEL LOG
router.post("/", auth, controller.addFuelLog);

module.exports = router;