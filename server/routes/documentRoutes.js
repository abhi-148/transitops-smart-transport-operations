const express = require("express");

const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");
const controller = require("../controllers/documentController");

// Get All Documents
router.get(
  "/",
  auth,
  controller.getDocuments
);

// Upload Document
router.post(
  "/",
  auth,
  upload.single("document"),
  controller.uploadDocument
);

// Delete Document
router.delete(
  "/:id",
  auth,
  controller.deleteDocument
);

module.exports = router;