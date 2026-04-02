const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
  getSummary,
  getCategoryBreakdown,
} = require("../controllers/dashboardController");

router.get("/summary", protect, getSummary);
router.get("/categories", protect, getCategoryBreakdown);

module.exports = router;