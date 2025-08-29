// server/controllers/caloriesController.js
const Calories = require("../models/Calories");

exports.addCalories = async (req, res) => {
  try {
    const { caloriesConsumed, meals } = req.body;
    const userId = req.user._id; // assuming you have auth middleware setting req.user

    const newEntry = new Calories({
      user: userId,
      caloriesConsumed,
      meals,
    });

    await newEntry.save();
    res.status(201).json({ message: "Calories entry saved", entry: newEntry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
