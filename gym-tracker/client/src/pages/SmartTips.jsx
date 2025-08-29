import React from "react";
import { Link } from "react-router-dom";

export default function SmartTips() {
  const tips = [
    "Drink at least 2-3 liters of water daily.",
    "Have pre-workout protein or carbs for energy.",
    "Post-workout: consume protein + carbs within 1 hour.",
    "Include healthy fats in your diet (almonds, avocado).",
    "Avoid junk food and sugary drinks.",
    "Try milkshakes with fruits & dry fruits as snacks.",
  ];

  return (
    <div style={styles.container}>
      <h1>Smart Gym Tips</h1>
      <ul style={{ marginTop: "20px" }}>
        {tips.map((tip, idx) => (
          <li key={idx} style={styles.tip}>{tip}</li>
        ))}
      </ul>
      <Link to="/dashboard" style={styles.backLink}>Back to Dashboard</Link>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px", color: "white", background: "linear-gradient(to bottom, #2d1b4e, #000000)" },
  tip: { padding: "10px", border: "1px solid #ff6ec7", borderRadius: "8px", margin: "5px 0", textAlign: "center" },
  backLink: { marginTop: "20px", color: "#ff6ec7", textDecoration: "none" },
};
