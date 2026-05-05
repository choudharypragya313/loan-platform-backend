const express = require("express");
const router = express.Router();

const appController = require("../controllers/applicationController");
const authMiddleware = require("../middleware/authMiddleware");

// Protected routes
router.post("/", authMiddleware, appController.createApplication);
router.get("/", authMiddleware, appController.getMyApplications);

module.exports = router;