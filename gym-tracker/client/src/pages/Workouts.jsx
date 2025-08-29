// src/pages/Workouts.jsx
import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../UserContext";
import axios from "axios";

export default function Workouts() {
  const { user, setUser } = useContext(UserContext);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [duration, setDuration] = useState("");
  const [workouts, setWorkouts] = useState(user?.workoutsLog || []);

  const workoutCategories = [
    {
      name: "Cardio",
      exercises: [
        { name: "Running", caloriesPerMin: 10 },
        { name: "Cycling", caloriesPerMin: 8 },
        { name: "Swimming", caloriesPerMin: 9 },
      ],
    },
    {
      name: "Strength",
      exercises: [
        { name: "Weight Lifting", caloriesPerMin: 7 },
        { name: "Bodyweight Training", caloriesPerMin: 6 },
      ],
    },
    {
      name: "Flexibility",
      exercises: [
        { name: "Yoga", caloriesPerMin: 4 },
        { name: "Pilates", caloriesPerMin: 5 },
      ],
    },
  ];

  // Fetch latest backend data on load
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/${user._id}`);
        const backendUser = res.data;
        setUser(backendUser);
        setWorkouts(backendUser.workoutsLog || []);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, [user._id]);

  // Simple streak logic
  const calculateStreak = (currentStreak, lastDate) => {
    if (!lastDate) return 1;

    const last = new Date(lastDate);
    const today = new Date();
    const diffTime = today - last;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return currentStreak + 1;
    if (diffDays === 0) return currentStreak;
    return 1;
  };

  const logWorkout = async () => {
    if (!selectedExercise || !duration || duration <= 0) {
      alert("Please select an exercise and enter a valid duration!");
      return;
    }

    const caloriesBurned = selectedExercise.caloriesPerMin * duration;
    const todayDate = new Date().toLocaleDateString();

    const newWorkout = {
      name: selectedExercise.name,
      duration,
      caloriesBurned,
      date: todayDate,
    };

    const updatedWorkouts = [...workouts, newWorkout];
    setWorkouts(updatedWorkouts);

    const updatedUser = {
      ...user,
      workouts: (user.workouts || 0) + 1,
      calories: (user.calories || 0) + caloriesBurned,
      workoutsLog: updatedWorkouts,
      lastWorkoutDate: todayDate,
      streak: calculateStreak(user.streak || 0, user.lastWorkoutDate),
    };

    setUser(updatedUser);
    localStorage.setItem("loggedUser", JSON.stringify(updatedUser));

    // ✅ Persist data in backend
   // Persist data in backend
try {
  await axios.put(`http://localhost:5000/api/users/update-workout/${user._id}`, {
    workouts: updatedUser.workouts,
    calories: updatedUser.calories,
    streak: updatedUser.streak,
    workoutEntry: newWorkout, // this will be pushed in backend
  });
  console.log("Workout saved to backend");
} catch (error) {
  console.error("Error updating backend stats:", error);
}


    // Reset form
    setDuration("");
    setSelectedExercise(null);
  };

  const totalCalories = workouts.reduce((acc, w) => acc + w.caloriesBurned, 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Workouts</h1>

      {!selectedCategory ? (
        <div>
          <h2>Select a Category</h2>
          {workoutCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat)}
              style={styles.categoryBtn}
            >
              {cat.name}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <h2>{selectedCategory.name} Exercises</h2>
          {selectedCategory.exercises.map((ex) => (
            <button
              key={ex.name}
              onClick={() => setSelectedExercise(ex)}
              style={{
                ...styles.exerciseCard,
                background:
                  selectedExercise?.name === ex.name
                    ? "rgba(255,110,199,0.6)"
                    : "rgba(255,255,255,0.1)",
              }}
            >
              {ex.name} ({ex.caloriesPerMin} kcal/min)
            </button>
          ))}

          {selectedExercise && (
            <div style={{ marginTop: "20px" }}>
              <input
                type="number"
                placeholder="Duration in minutes"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                style={styles.durationInput}
              />
              <br />
              <button onClick={logWorkout} style={styles.logBtn}>
                Log {selectedExercise.name}
              </button>
            </div>
          )}

          <br />
          <button
            onClick={() => {
              setSelectedCategory(null);
              setSelectedExercise(null);
            }}
            style={styles.backBtn}
          >
            Back to Categories
          </button>
        </div>
      )}

      <div style={styles.loggedContainer}>
        <h2>Logged Workouts</h2>
        {workouts.length === 0 ? (
          <p>No workouts logged yet.</p>
        ) : (
          <ul>
            {workouts.map((w, index) => (
              <li key={index}>
                {w.name} - {w.duration} min - {w.caloriesBurned} kcal
              </li>
            ))}
          </ul>
        )}
        {workouts.length > 0 && (
          <h3>Total Calories Burned: {totalCalories} kcal</h3>
        )}
      </div>

      <p>Total Workouts (Profile Stats): {user?.workouts || 0}</p>
      <p>Total Calories (Profile Stats): {user?.calories || 0}</p>
      <p>Streak: {user?.streak || 0} days</p>

      <Link to="/dashboard" style={styles.backLink}>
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
  title: { marginBottom: "20px" },
  categoryBtn: {
    margin: "10px",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  exerciseCard: {
    margin: "10px",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
    display: "inline-block",
    border: "none",
    transition: "0.3s",
  },
  durationInput: {
    padding: "10px",
    borderRadius: "5px",
    marginTop: "10px",
    border: "none",
    width: "200px",
    textAlign: "center",
  },
  logBtn: {
    marginTop: "10px",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: "#d946ef",
    border: "none",
    color: "white",
  },
  backBtn: {
    marginTop: "20px",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  loggedContainer: { marginTop: "30px", textAlign: "center" },
  backLink: { color: "#ff6ec7", marginTop: "20px", textDecoration: "none" },
};