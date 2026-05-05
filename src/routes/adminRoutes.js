const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Admin only routes
router.get("/applications", authMiddleware, adminMiddleware, adminController.getAllApplications);
router.patch("/applications/:id", authMiddleware, adminMiddleware, adminController.updateStatus);

module.exports = router;