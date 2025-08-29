// routes/workouts.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Add workout
router.post("/add", async (req, res) => {
  try {
    const { userId, caloriesBurned } = req.body;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.workouts += 1;
    user.calories += caloriesBurned;

    // Calculate streak
    const today = new Date();
    const lastWorkout = user.lastWorkout ? new Date(user.lastWorkout) : null;
    
    if (lastWorkout) {
      const diffTime = today - lastWorkout;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) user.streak += 1; // consecutive day
      else if (diffDays > 1) user.streak = 1; // streak broken
    } else {
      user.streak = 1; // first workout
    }

    user.lastWorkout = today;
    await user.save();

    res.json({ message: "Workout updated", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
