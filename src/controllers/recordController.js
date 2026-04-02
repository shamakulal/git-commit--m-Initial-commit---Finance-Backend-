const Record = require("../models/Record");

// CREATE RECORD
exports.createRecord = async (req, res) => {
  try {
    const record = await Record.create({
      ...req.body,
      user: req.user.id, // from token
    });

    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET RECORDS (with filters)
exports.getRecords = async (req, res) => {
  try {
    const { type, category, page = 1 } = req.query;

    let filter = { user: req.user.id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    const limit = 5; // records per page
    const skip = (page - 1) * limit;

    const records = await Record.find(filter)
      .skip(skip)
      .limit(limit);

    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// UPDATE RECORD
exports.updateRecord = async (req, res) => {
  try {
    const record = await Record.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id }, // 🔐 ownership check
      req.body,
      { returnDocument: "after" }
    );

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE RECORD
exports.deleteRecord = async (req, res) => {
  try {
    const record = await Record.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id, // 🔐 ownership check
    });

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json({ message: "Record deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};