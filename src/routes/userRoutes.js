const express = require("express");
const router = express.Router();

const { protect } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

// =======================
// ONLY ADMIN
// =======================
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin 👑",
  });
});

// =======================
// ADMIN & MANAGER
// =======================
router.get("/manager",protect,authorizeRoles("admin", "manager"),(req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin or Manager 👔",
    });
  }
);

// =======================
// ALL LOGGED-IN USERS
// =======================
router.get("/profile", protect, (req, res) => {
  res.json({
    success: true,
    message: "Welcome User 👤",
    user: req.user,
  });
});

module.exports = router;
