const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth");
const { loginUser, registerUser } = require("../controllers/userController");

// Auth routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected profile route
router.get("/profile", authMiddleware, (req, res) => {
  return res.json({
    message: "Protected Route",
    user: {
      id: req.user.id,     // comes from JWT payload
      email: req.user.email,
      // no password exposed!
    },
  });
});

module.exports = router;
