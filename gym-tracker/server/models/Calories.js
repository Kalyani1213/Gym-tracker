// server/models/Calories.js

const mongoose = require("mongoose");

// Schema for storing calories input by users
const CaloriesSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Reference to the User model
      required: true,
    },
    date: {
      type: Date,
      default: Date.now, // default to current date
    },
    caloriesConsumed: {
      type: Number,
      required: true,
    },
    meals: [
      {
        name: { type: String },
        calories: { type: Number },
      },
    ],
  },
  {
    timestamps: true, // adds createdAt and updatedAt fields automatically
  }
);

module.exports = mongoose.model("Calories", CaloriesSchema);
