const express = require("express");
const {
  getLeaderboard,
  updateWorkout,
  updateCalories,
  getAllUsers,
  getUserById,
  tickStreak,
} = require("../controllers/userControllers");

const router = express.Router();

// Leaderboard
router.get("/leaderboard", getLeaderboard);

// Update stats
router.put("/update-workout/:id", updateWorkout);
router.put("/update-calories/:id", updateCalories);

// Users
router.get("/all", getAllUsers);
router.get("/:id", getUserById);

// Streak
router.patch("/tick-streak/:id", tickStreak);

module.exports = router;
