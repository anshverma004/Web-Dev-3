const express = require("express");
const authRoutes = require("./authRoutes");
const noteRoutes = require("./noteRoutes");
const protectedRoutes = require("./protectedRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/notes", noteRoutes);
router.use("/protected", protectedRoutes);

module.exports = router;
