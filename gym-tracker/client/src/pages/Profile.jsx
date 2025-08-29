import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Line, Pie } from "react-chartjs-2";
import { UserContext } from "../UserContext";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function Profile() {
  const { user } = useContext(UserContext);
  const userName = user.username || user.name || "User";

  const weeklyCaloriesData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Calories Consumed",
        data: Array(7).fill(Math.round((user.calories || 0) / 7)),
        borderColor: "#ff6ec7",
        backgroundColor: "rgba(255,110,199,0.2)",
        tension: 0.4,
      },
      {
        label: "Calories Burned",
        data: Array(7).fill(Math.round(((user.calories || 0) * 0.8) / 7)),
        borderColor: "#d946ef",
        backgroundColor: "rgba(217,70,239,0.2)",
        tension: 0.4,
      },
    ],
  };

  const macroDistribution = {
    labels: ["Protein", "Carbs", "Fats"],
    datasets: [
      {
        data: [
          (user.workouts || 0) * 2,
          (user.calories || 0) * 0.5,
          (user.streak || 0) * 5,
        ],
        backgroundColor: ["#d946ef", "#ff6ec7", "#9b59b6"],
        hoverOffset: 10,
      },
    ],
  };

  const stats = [
    { label: "Total Workouts", value: user.workouts || 0 },
    { label: "Calories Burned", value: Math.round((user.calories || 0) * 0.8) },
    { label: "Streak", value: (user.streak || 0) + " days" },
  ];

  const badges = ["🏅 First Workout", "💪 1 Week Goal Achieved", "🥗 Healthy Eating Streak"];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom, #2d1b4e, #000)", color: "white", padding: "20px", textAlign: "center" }}>
      <h1 style={{ color: "#ff6ec7", marginBottom: "30px" }}>{userName}'s Profile</h1>

      {/* Stats */}
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap", marginBottom: "40px" }}>
        {stats.map((s, idx) => (
          <div key={idx} style={{ background: "rgba(255,255,255,0.1)", padding: "20px", borderRadius: "10px", minWidth: "180px" }}>
            <h3>{s.label}</h3>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#d946ef" }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap", justifyContent: "center", marginBottom: "40px" }}>
        <div style={{ background: "rgba(255,255,255,0.1)", padding: "20px", borderRadius: "10px", minWidth: "300px" }}>
          <h3>Weekly Calories</h3>
          <Line data={weeklyCaloriesData} />
        </div>
        <div style={{ background: "rgba(255,255,255,0.1)", padding: "20px", borderRadius: "10px", minWidth: "300px" }}>
          <h3>Macro Distribution</h3>
          <Pie data={macroDistribution} />
        </div>
      </div>

      {/* Badges */}
      <div style={{ marginBottom: "40px" }}>
        <h3>Achievements</h3>
        <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
          {badges.map((b, idx) => <div key={idx} style={{ background: "rgba(255,255,255,0.1)", padding: "10px 15px", borderRadius: "8px" }}>{b}</div>)}
        </div>
      </div>

      <Link to="/dashboard" style={{ color: "#ff6ec7", fontWeight: "bold" }}>Back to Dashboard</Link>
    </div>
  );
}
