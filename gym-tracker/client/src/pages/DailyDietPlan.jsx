import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function DailyDietPlan() {
  const [gender, setGender] = useState("male");
  const [goal, setGoal] = useState("muscle"); // muscle or weightLoss
  const [age, setAge] = useState(25);
  const [weight, setWeight] = useState(70); // in kg
  const [height, setHeight] = useState(175); // in cm
  const [activity, setActivity] = useState("moderate"); // sedentary, light, moderate, heavy

  // Basal Metabolic Rate (BMR) using Mifflin-St Jeor Equation
  const calculateBMR = () => {
    if (gender === "male") {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      return 10 * weight + 6.25 * height - 5 * age - 161;
    }
  };

  // Activity multiplier
  const activityMultiplier = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    heavy: 1.725,
  };

  // Total Daily Energy Expenditure
  const TDEE = Math.round(calculateBMR() * activityMultiplier[activity]);

  // Calories adjustment based on goal
  const dailyCalories = goal === "muscle" ? TDEE + 500 : TDEE - 500;

  // Approximate weight change per week
  const weeklyWeightChange = ((dailyCalories - TDEE) * 7) / 7700; // 7700 kcal ~ 1kg fat

  // Sample diet plan
  const dietPlans = {
    male: {
      muscle: [
        { meal: "Breakfast", items: "Oats + Eggs + Banana", calories: 500 },
        { meal: "Mid-Morning", items: "Sprouts + Whey Protein", calories: 300 },
        { meal: "Lunch", items: "Chicken Breast + Brown Rice + Veggies", calories: 700 },
        { meal: "Snack", items: "Dry Fruits Shake (milk + almonds + dates)", calories: 350 },
        { meal: "Dinner", items: "Grilled Fish + Quinoa + Salad", calories: 600 },
      ],
      weightLoss: [
        { meal: "Breakfast", items: "Oats + Greek Yogurt + Berries", calories: 400 },
        { meal: "Mid-Morning", items: "Apple + Almonds", calories: 200 },
        { meal: "Lunch", items: "Grilled Chicken + Salad", calories: 500 },
        { meal: "Snack", items: "Sprouts + Green Tea", calories: 150 },
        { meal: "Dinner", items: "Paneer/Tofu + Veggies", calories: 450 },
      ],
    },
    female: {
      muscle: [
        { meal: "Breakfast", items: "Oats + Eggs + Berries", calories: 400 },
        { meal: "Mid-Morning", items: "Sprouts + Whey Protein", calories: 250 },
        { meal: "Lunch", items: "Tofu + Brown Rice + Veggies", calories: 600 },
        { meal: "Snack", items: "Dry Fruits Shake", calories: 300 },
        { meal: "Dinner", items: "Grilled Fish + Quinoa + Salad", calories: 500 },
      ],
      weightLoss: [
        { meal: "Breakfast", items: "Oats + Greek Yogurt + Fruits", calories: 350 },
        { meal: "Mid-Morning", items: "Apple + Almonds", calories: 150 },
        { meal: "Lunch", items: "Grilled Tofu + Salad", calories: 400 },
        { meal: "Snack", items: "Sprouts + Green Tea", calories: 150 },
        { meal: "Dinner", items: "Paneer + Veggies", calories: 350 },
      ],
    },
  };

  const plan = dietPlans[gender][goal];

  return (
    <div style={styles.container}>
      <h1>Daily Diet Plan ({gender} - {goal === "muscle" ? "Muscle Gain" : "Weight Loss"})</h1>

      {/* Input Form */}
      <div style={styles.selection}>
        <label>
          Gender: 
          <select value={gender} onChange={e => setGender(e.target.value)} style={styles.select}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label>
          Goal: 
          <select value={goal} onChange={e => setGoal(e.target.value)} style={styles.select}>
            <option value="muscle">Muscle Gain</option>
            <option value="weightLoss">Weight Loss</option>
          </select>
        </label>

        <label>
          Age: 
          <input type="number" value={age} onChange={e => setAge(Number(e.target.value))} style={styles.select}/>
        </label>

        <label>
          Weight (kg): 
          <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} style={styles.select}/>
        </label>

        <label>
          Height (cm): 
          <input type="number" value={height} onChange={e => setHeight(Number(e.target.value))} style={styles.select}/>
        </label>

        <label>
          Activity: 
          <select value={activity} onChange={e => setActivity(e.target.value)} style={styles.select}>
            <option value="sedentary">Sedentary</option>
            <option value="light">Light</option>
            <option value="moderate">Moderate</option>
            <option value="heavy">Heavy</option>
          </select>
        </label>
      </div>

      {/* Weight Gain/Loss Info */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <h3>Daily Calories: {dailyCalories} kcal</h3>
        <h3>Expected Weekly {goal === "muscle" ? "Weight Gain" : "Weight Loss"}: {weeklyWeightChange.toFixed(2)} kg</h3>
      </div>

      {/* Diet Plan Table */}
      <div style={styles.table}>
        {plan.map((row, idx) => (
          <div key={idx} style={styles.row}>
            <div style={styles.box}>{row.meal}</div>
            <div style={styles.box}>{row.items}</div>
            <div style={styles.box}>{row.calories} kcal</div>
          </div>
        ))}
      </div>

      <Link to="/dashboard" style={styles.backLink}>Back to Dashboard</Link>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px", color: "white", background: "linear-gradient(to bottom, #2d1b4e, #000000)" },
  selection: { marginBottom: "20px", display: "flex", flexWrap: "wrap", gap: "15px" },
  select: { marginLeft: "5px", padding: "5px", borderRadius: "5px" },
  table: { display: "flex", flexDirection: "column", width: "90%", maxWidth: "600px" },
  row: { display: "flex", gap: "10px", marginBottom: "10px" },
  box: { flex: 1, border: "1px solid #ff6ec7", borderRadius: "8px", padding: "10px", textAlign: "center" },
  backLink: { marginTop: "20px", color: "#ff6ec7", textDecoration: "none" },
};
