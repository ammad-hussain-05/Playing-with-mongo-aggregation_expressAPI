const express = require("express");
const User = require("../models/user");
const router = express.Router();

// Add user
router.post("/add", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Aggregation example: average salary by city
router.get("/avg-salary", async (req, res) => {
  try {
    const result = await User.aggregate([
      { $group: { _id: "$city",
        avgSalary: { $avg: "$salary" } } 
      }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
  
});

module.exports = router;
