import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function FoodTracker() {
  const [foodList, setFoodList] = useState([]);
  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [calories, setCalories] = useState("");
  const [goal, setGoal] = useState("muscle");
  const [gender, setGender] = useState("male");

  const addFood = () => {
    if (!foodName || !quantity || !calories) {
      alert("Fill all fields");
      return;
    }
    const newFood = { foodName, quantity, calories: Number(calories) };
    setFoodList([...foodList, newFood]);
    setFoodName("");
    setQuantity("");
    setCalories("");
  };

  const totalCalories = foodList.reduce((acc, f) => acc + f.calories, 0);

  return (
    <div style={styles.container}>
      <h1>Food Tracker</h1>

      <div style={styles.inputContainer}>
        <label>
          Select Gender:
          <select value={gender} onChange={(e) => setGender(e.target.value)} style={styles.input}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label>
          Select Goal:
          <select value={goal} onChange={(e) => setGoal(e.target.value)} style={styles.input}>
            <option value="muscle">Muscle Gain</option>
            <option value="weightLoss">Weight Loss</option>
          </select>
        </label>

        <input
          type="text"
          placeholder="Food Name"
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Calories per serving"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          style={styles.input}
        />
        <button onClick={addFood} style={styles.button}>Add Food</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h2>Logged Foods</h2>
        {foodList.length === 0 ? <p>No foods logged yet</p> : (
          <ul>
            {foodList.map((f, index) => (
              <li key={index}>{f.foodName} - {f.quantity} serving(s) - {f.calories} kcal</li>
            ))}
          </ul>
        )}
        {foodList.length > 0 && <h3>Total Calories Consumed: {totalCalories} kcal</h3>}
      </div>

      <div style={{ marginTop: "30px", display: "flex", flexDirection: "column", gap: "15px" }}>
        <h2>Diet Pages</h2>
        <Link to="/gym-diet" style={styles.pageLink}>Gym Diet</Link>
        <Link to="/junk-foods" style={styles.pageLink}>Junk Foods</Link>
        <Link to="/daily-diet-plan" style={styles.pageLink}>Daily Diet Plan</Link>
      </div>

      <Link to="/dashboard" style={styles.backLink}>Back to Dashboard</Link>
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
  pageLink: {
    padding: "12px",
    borderRadius: "8px",
    backgroundColor: "#4b2e8a",
    color: "white",
    textDecoration: "none",
    textAlign: "center",
    fontWeight: "bold"
  },
  backLink: { color: "#ff6ec7", marginTop: "20px", textDecoration: "none" },
};
