const User = require("../models/User");

exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.find({}).lean(); // get all users with their stored stats

    const formattedUsers = users.map(u => ({
      _id: u._id,
      name: u.name,
      username: u.username,
      workouts: u.workouts || 0,
      streak: u.streak || 0,
      calories: u.calories || 0,
      lastWorkoutDate: u.lastWorkoutDate,
      lastCalorieLog: u.lastCalorieLog,
    }));

    res.json(formattedUsers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
