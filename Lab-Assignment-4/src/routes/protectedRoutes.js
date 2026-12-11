const express = require("express");
const { verifyToken, authorizeRoles } = require("../middleware/authMiddleware");
const { getProfile, getAdminDashboard } = require("../controllers/userController");

const router = express.Router();

router.get("/profile", verifyToken, getProfile);
router.get("/admin", verifyToken, authorizeRoles("admin"), getAdminDashboard);

module.exports = router;
