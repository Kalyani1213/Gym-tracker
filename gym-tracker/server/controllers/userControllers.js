const User = require("../models/User");

// -------------------- Leaderboard --------------------
const getLeaderboard = async (req, res) => {
  try {
    const friends = await User.find()
      .select("-password")
      .sort({ calories: -1, streak: -1 })
      .limit(10);
    res.json(friends);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Update Workout --------------------
const updateWorkout = async (req, res) => {
  try {
    const { workouts,calories,workoutEntry } = req.body; // { name, duration, caloriesBurned, date }

    const u = await User.findById(req.params.id);
    if (!u) return res.status(404).json({ message: "User not found" });

    // increment workout count
    u.workouts = (u.workouts || 0) + 1;

    // add log
    if (workoutEntry) {
      u.workoutsLog=u.workoutsLog || [];
      u.workoutsLog.push(workoutEntry);
    }

    // update last workout date
    u.lastWorkoutDate = new Date().toDateString();

    await u.save();
    res.json(u);
  } catch (error) {
    res.status(500).json({ message: "Error updating workouts", error: error?.message });
  }
};


// -------------------- Update Calories --------------------
const updateCalories = async (req, res) => {
  try {
    const { calories, streak, lastCalorieLog, calorieEntry } = req.body;
    const u = await User.findById(req.params.id);
    if (!u) return res.status(404).json({ message: "User not found" });

    // If frontend sends individual calorieEntry (for log)
    if (calorieEntry?.calories) {
      u.calories = (u.calories || 0) + calorieEntry.calories;
      u.caloriesLog.push(calorieEntry); // permanent log
    }
    // If frontend sends total calories, streak, lastCalorieLog
    else if (calories != null) {
      u.calories = calories;
      u.streak = streak;
      u.lastCalorieLog = lastCalorieLog;
    }

    // Update lastCalorieLog if not already set
    if (!u.lastCalorieLog && calorieEntry?.date) {
      u.lastCalorieLog = calorieEntry.date;
    }

    await u.save();
    res.json({ message: "Calories updated successfully", user: u });
  } catch (error) {
    res.status(500).json({ message: "Error updating calories", error: error?.message });
  }
};


// -------------------- Get all users --------------------
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Get single user --------------------
const getUserById = async (req, res) => {
  try {
    const u = await User.findById(req.params.id).select("-password");
    if (!u) return res.status(404).json({ message: "User not found" });
    res.json(u);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Tick streak (increment once/day) --------------------
const tickStreak = async (req, res) => {
  try {
    const u = await User.findById(req.params.id);
    if (!u) return res.status(404).json({ message: "User not found" });

    const today = new Date().toDateString();

    // if user logged either a workout or calories today → count it
    if (u.lastWorkoutDate === today || u.lastCalorieLog === today) {
      // only increment if streak not already updated today
      if (u.streakDate !== today) {
        u.streak = (u.streak || 0) + 1;
        u.streakDate = today;
        await u.save();
      }
    }

    res.json(u);
  } catch (error) {
    res.status(500).json({ message: "Failed to tick streak" });
  }
};

module.exports = {
  getLeaderboard,
  updateWorkout,
  updateCalories,
  getAllUsers,
  getUserById,
  tickStreak,
};
