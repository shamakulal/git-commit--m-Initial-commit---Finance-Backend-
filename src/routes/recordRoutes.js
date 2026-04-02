const express = require("express");
const router = express.Router();

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/recordController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// 👀 All logged-in users can read
router.get("/", protect, getRecords);

// 👑 Only admin can modify
router.post("/", protect, authorize("admin"), createRecord);
router.put("/:id", protect, authorize("admin"), updateRecord);
router.delete("/:id", protect, authorize("admin"), deleteRecord);

module.exports = router;