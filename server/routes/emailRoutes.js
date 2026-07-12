const express = require("express");

const router = express.Router();

const auth = require("../middlewares/authMiddleware");

const controller = require("../controllers/emailController");

router.get(
  "/license-reminder",
  auth,
  controller.sendLicenseReminder
);

module.exports = router;