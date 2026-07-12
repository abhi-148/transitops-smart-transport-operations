const express = require("express");

const router = express.Router();

const auth = require("../middlewares/authMiddleware");

const reportController = require("../controllers/reportController");

router.get("/", auth, reportController.getReport);
router.get("/charts", auth, reportController.getChartData);

module.exports = router;