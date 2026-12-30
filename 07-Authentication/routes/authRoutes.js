const express = require("express");
const router = express.Router();
const { registerUser,loginUser,refreshAccessToken,logoutUser } = require("../controller/authController"); 
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/authorizeRole");

router.post("/register",registerUser);
router.post("/refresh",refreshAccessToken);
router.post("/logout",logoutUser);
router.post("/login",loginUser);

router.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: "Welcome to your profile", user: req.user });
});

router.delete("/admin-test",authMiddleware, authorizeRole, (req, res) => {
  res.json({ message: "Welcome, Admin!" });
});

module.exports = router;