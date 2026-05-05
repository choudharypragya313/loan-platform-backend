const express = require("express");
const router = express.Router();
const auth = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", auth.register);
router.post("/login", auth.login);

// 🔐 protected route
router.get("/me", authMiddleware, (req, res) => {
  res.json({ message: "Protected route working", user: req.user });
});

module.exports = router;