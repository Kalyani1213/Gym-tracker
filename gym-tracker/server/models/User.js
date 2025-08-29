// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  workouts: { type: Number, default: 0 },
  calories: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastWorkoutDate: { type: String }, // for streak calculation
  lastCalorieLog: { type: String }, // for streak calculation
  streakDate: { type: String } // last date streak was updated
});

module.exports = mongoose.model("User", userSchema);
