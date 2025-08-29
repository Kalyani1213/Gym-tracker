import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function GymDiet() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("muscle");
  const [dietPlan, setDietPlan] = useState([]);

  const calculateDiet = () => {
    if (!age || !height || !weight) {
      alert("Fill all fields");
      return;
    }

    // Basic calorie calculation (BMR approx)
    let bmr;
    if (gender === "male") {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // Goal adjustment
    if (goal === "muscle") bmr += 400; // surplus for muscle gain
    if (goal === "weightLoss") bmr -= 400; // deficit for fat loss

    // Smart food recommendation based on gender & goal
    const maleMuscle = [
      { name: "Chicken Breast", quantity: "200g", timing: "Lunch/Dinner" },
      { name: "Eggs", quantity: "3-4", timing: "Breakfast" },
      { name: "Whey Protein", quantity: "1 scoop", timing: "Post Workout" },
      { name: "Sprouts", quantity: "100g", timing: "Snack" },
      { name: "Creatine", quantity: "5g", timing: "Pre Workout" }
    ];

    const maleWeightLoss = [
      { name: "Greek Yogurt", quantity: "150g", timing: "Breakfast" },
      { name: "Oats", quantity: "50g", timing: "Breakfast" },
      { name: "Sprouts", quantity: "100g", timing: "Snack" }
    ];

    const femaleMuscle = [
      { name: "Tofu", quantity: "150g", timing: "Lunch/Dinner" },
      { name: "Eggs", quantity: "2-3", timing: "Breakfast" },
      { name: "Whey Protein", quantity: "1 scoop", timing: "Post Workout" },
      { name: "Sprouts", quantity: "80g", timing: "Snack" }
    ];

    const femaleWeightLoss = [
      { name: "Greek Yogurt", quantity: "120g", timing: "Breakfast" },
      { name: "Oats", quantity: "40g", timing: "Breakfast" },
      { name: "Sprouts", quantity: "80g", timing: "Snack" }
    ];

    let plan = [];
    if (gender === "male" && goal === "muscle") plan = maleMuscle;
    if (gender === "male" && goal === "weightLoss") plan = maleWeightLoss;
    if (gender === "female" && goal === "muscle") plan = femaleMuscle;
    if (gender === "female" && goal === "weightLoss") plan = femaleWeightLoss;

    // Add approximate calories per item (optional)
    setDietPlan(plan);
  };

  return (
    <div style={styles.container}>
      <h1>Gym Diet Plan</h1>

      <div style={styles.inputContainer}>
        <label>
          Gender:
          <select value={gender} onChange={(e) => setGender(e.target.value)} style={styles.input}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label>
          Goal:
          <select value={goal} onChange={(e) => setGoal(e.target.value)} style={styles.input}>
            <option value="muscle">Muscle Gain</option>
            <option value="weightLoss">Weight Loss</option>
          </select>
        </label>

        <input
          type="number"
          placeholder="Age (years)"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={styles.input}
        />
        <button onClick={calculateDiet} style={styles.button}>Generate Diet Plan</button>
      </div>

      {dietPlan.length > 0 && (
        <div style={{ marginTop: "20px", textAlign: "left", maxWidth: "500px" }}>
          <h2>Recommended Foods:</h2>
          {dietPlan.map((f, idx) => (
            <div key={idx} style={{ marginBottom: "10px" }}>
              <strong>{f.name}</strong> - {f.quantity} - <em>{f.timing}</em>
            </div>
          ))}
        </div>
      )}

      <Link to="/food-tracker" style={styles.backLink}>Back to Food Tracker</Link>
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
  inputContainer: { display: "flex", flexDirection: "column", gap: "10px", width: "300px", marginTop: "20px" },
  input: { padding: "8px", borderRadius: "5px", border: "none" },
  button: { padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#d946ef", color: "white", cursor: "pointer" },
  backLink: { color: "#ff6ec7", marginTop: "20px", textDecoration: "none" },
};
