const Record = require("../models/Record");
const mongoose = require("mongoose");
// GET SUMMARY
exports.getSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const records = await Record.find({ user: userId });

    let totalIncome = 0;
    let totalExpense = 0;

    records.forEach((rec) => {
      if (rec.type === "income") {
        totalIncome += rec.amount;
      } else {
        totalExpense += rec.amount;
      }
    });

    const netBalance = totalIncome - totalExpense;

    res.json({
      totalIncome,
      totalExpense,
      netBalance,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CATEGORY BREAKDOWN
exports.getCategoryBreakdown = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await Record.aggregate([
      
      { $match: { user: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
    ]);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};