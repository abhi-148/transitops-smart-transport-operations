const express = require("express");

const router = express.Router();

const driverController = require("../controllers/driverController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/", authMiddleware, driverController.getDrivers);

router.post("/", authMiddleware, driverController.createDriver);

router.put("/:id", authMiddleware, driverController.updateDriver);

router.delete("/:id", authMiddleware, driverController.deleteDriver);

module.exports = router;