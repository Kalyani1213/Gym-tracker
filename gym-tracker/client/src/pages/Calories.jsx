// src/pages/Calories.jsx
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../UserContext";
import axios from "axios";

export default function Calories() {
  const { user, setUser } = useContext(UserContext);

  const [weight, setWeight] = useState(user?.weight || "");
  const [duration, setDuration] = useState("");
  const [age, setAge] = useState(user?.age || "");
  const [gender, setGender] = useState(user?.gender || "male");
  const [exercise, setExercise] = useState("running");
  const [goal, setGoal] = useState("muscle");
  const [calories, setCalories] = useState(null);
  const [recommendedCalories, setRecommendedCalories] = useState(null);
  const [macros, setMacros] = useState(null);

  const MET_VALUES = {
    running: 9.8,
    cycling: 8.0,
    swimming: 7.0,
    walking: 3.5,
    weightlifting: 6.0,
    yoga: 3.0,
  };

  const calculateCalories = async () => {
    if (!weight || !duration || !age) {
      alert("Please enter weight, duration, and age");
      return;
    }

    const met = MET_VALUES[exercise];
    let cal = ((met * 3.5 * weight) / 200) * duration;
    cal = gender === "male" ? cal : cal * 0.9;
    if (age < 18) cal *= 1.05;
    else if (age > 50) cal *= 0.95;

    setCalories(cal.toFixed(2));

    let baseCalories = weight * 30;
    if (goal === "muscle") baseCalories += 300;
    else baseCalories -= 500;

    setRecommendedCalories(baseCalories);

    const protein = ((baseCalories * 0.3) / 4).toFixed(0);
    const carbs = ((baseCalories * 0.5) / 4).toFixed(0);
    const fats = ((baseCalories * 0.2) / 9).toFixed(0);

    setMacros({ protein, carbs, fats });

    // Calculate streak
    const todayDate = new Date().toDateString();
    const newStreak = calculateStreak(
      user.streak || 0,
      user.lastWorkoutDate,
      user.lastCalorieLog,
      todayDate
    );

    const updatedUser = {
      ...user,
      weight,
      age,
      gender,
      calories: (user?.calories || 0) + cal,
      lastCalorieLog: todayDate,
      streak: newStreak,
    };

    // Update context and localStorage
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    // Save to backend permanently
    try {
      await axios.put(`http://localhost:5000/api/users/update-calories/${user._id}`, {
        calories: updatedUser.calories,
        streak: updatedUser.streak,
        lastCalorieLog: updatedUser.lastCalorieLog,
      });
      console.log("Calories saved to backend");
    } catch (err) {
      console.error("Failed to save calories to backend", err);
    }
  };

  const calculateStreak = (currentStreak, lastWorkoutDate, lastCalorieLog, todayDate) => {
    const lastDateStr = lastWorkoutDate || lastCalorieLog;
    if (!lastDateStr) return 1;

    const last = new Date(lastDateStr);
    const today = new Date(todayDate);
    const diffTime = today - last;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return currentStreak + 1;
    if (diffDays === 0) return currentStreak;
    return 1;
  };

  return (
    <div style={styles.container}>
      <h1>Calories Tracker</h1>

      <div style={styles.form}>
        <label>
          Weight (kg):
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            style={styles.input}
          />
        </label>

        <label>
          Age (years):
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={styles.input}
          />
        </label>

        <label>
          Gender:
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            style={styles.input}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label>
          Goal:
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            style={styles.input}
          >
            <option value="muscle">Muscle Gain</option>
            <option value="weightLoss">Weight Loss</option>
          </select>
        </label>

        <label>
          Exercise:
          <select
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            style={styles.input}
          >
            <option value="running">Running</option>
            <option value="cycling">Cycling</option>
            <option value="swimming">Swimming</option>
            <option value="walking">Walking</option>
            <option value="weightlifting">Weight Lifting</option>
            <option value="yoga">Yoga</option>
          </select>
        </label>

        <label>
          Duration (minutes):
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            style={styles.input}
          />
        </label>

        <button onClick={calculateCalories} style={styles.button}>
          Calculate
        </button>
      </div>

      {calories && (
        <div style={{ marginTop: "20px" }}>
          <h2>Calories Burned During Exercise: {calories} kcal</h2>
          <h3>Recommended Daily Calories: {recommendedCalories} kcal</h3>
          <h4>
            Macros (Protein/Carbs/Fats): {macros.protein}g / {macros.carbs}g / {macros.fats}g
          </h4>
          <p>Follow your gym diet and avoid junk foods for best results!</p>
        </div>
      )}

      <p>Total Calories (Profile Stats): {user?.calories || 0}</p>
      <p>Streak: {user?.streak || 0} days</p>

      <Link to="/dashboard" style={{ color: "#ff6ec7", marginTop: "20px" }}>
        Back to Dashboard
      </Link>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "linear-gradient(to bottom, #2d1b4e, #000000)",
    color: "white",
    textAlign: "center",
    padding: "20px",
  },
  form: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "300px",
  },
  input: {
    width: "100%",
    padding: "5px",
    borderRadius: "5px",
    border: "none",
  },
  button: {
    padding: "8px",
    backgroundColor: "#d946ef",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  },
};
