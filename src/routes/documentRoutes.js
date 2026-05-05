const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const documentController = require("../controllers/documentController");
const authMiddleware = require("../middleware/authMiddleware");

// Upload file
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  documentController.uploadDocument
);

module.exports = router;