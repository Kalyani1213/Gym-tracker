import React from "react";
import { Link } from "react-router-dom";

export default function JunkFoodAvoidance() {
  const junkFoods = [
    "Soda/Soft Drinks",
    "Chips & Packaged Snacks",
    "Fried Foods",
    "Sugary Desserts",
    "Fast Food Burgers/Pizzas"
  ];

  return (
    <div style={styles.container}>
      <h1>Junk Food Avoidance</h1>
      <ul style={{ marginTop: "20px" }}>
        {junkFoods.map((food, idx) => (
          <li key={idx} style={styles.item}>{food}</li>
        ))}
      </ul>
      <p style={{ marginTop: "20px" }}>Avoid these to maximize your gym results!</p>
      <Link to="/dashboard" style={styles.backLink}>Back to Dashboard</Link>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px", color: "white", background: "linear-gradient(to bottom, #2d1b4e, #000000)" },
  item: { padding: "10px", border: "1px solid #ff6ec7", borderRadius: "8px", margin: "5px 0", textAlign: "center" },
  backLink: { marginTop: "20px", color: "#ff6ec7", textDecoration: "none" },
};
