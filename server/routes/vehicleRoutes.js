const express = require("express");

const router = express.Router();

const vehicleController = require("../controllers/vehicleController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/", authMiddleware, vehicleController.getVehicles);

router.get("/:id", authMiddleware, vehicleController.getVehicleById);

router.post("/", authMiddleware, vehicleController.createVehicle);

router.put("/:id", authMiddleware, vehicleController.updateVehicle);

router.delete("/:id", authMiddleware, vehicleController.deleteVehicle);

module.exports = router;