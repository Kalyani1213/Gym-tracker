const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ✅ Compare two friends' gym stats
router.get("/:userId/:friendId", async (req, res) => {
  try {
    const { userId, friendId } = req.params;

    const user = await User.findById(userId, "name calories workouts");
    const friend = await User.findById(friendId, "name calories workouts");

    if (!user || !friend) return res.status(404).json({ message: "User not found" });

    res.json({
      user: { name: user.name, calories: user.calories, workouts: user.workouts },
      friend: { name: friend.name, calories: friend.calories, workouts: friend.workouts },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
