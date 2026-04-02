const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const { createUser, getUsers, loginUser } = require("../controllers/userController");

router.post("/", createUser);
router.post("/login", loginUser);

// ✅ ONLY THIS (protected)
router.get("/", protect, authorize("admin"), getUsers);

module.exports = router;