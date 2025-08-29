import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaFire, FaDumbbell, FaShareAlt, FaUser, FaUtensils } from "react-icons/fa";
import { UserContext } from "../UserContext";

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const userName = user.username || user.name || "User";

  const cardStyle = {
    background: "rgba(255,255,255,0.1)",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "150px",
    textAlign: "center",
    color: "white",
    textDecoration: "none",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "linear-gradient(to bottom, #2d1b4e, #000000)",
        color: "white",
        padding: "20px",
      }}
    >
      {/* Top navigation */}
      <div style={{ alignSelf: "flex-end", marginBottom: "40px" }}>
        <Link
          to="/"
          style={{
            padding: "6px 14px",
            border: "2px solid white",
            borderRadius: "8px",
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Home
        </Link>
      </div>

      <h1 style={{ fontSize: "2rem", marginBottom: "30px", textAlign: "center" }}>
        Welcome Back, <span style={{ color: "#ff6ec7" }}>{userName}!</span>
      </h1>

      {/* Navigation Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Link to="/workouts" style={cardStyle}>
          <FaDumbbell size={30} style={{ marginBottom: "10px" }} />
          <h3>Workouts</h3>
        </Link>

        <Link to="/calories" style={cardStyle}>
          <FaFire size={30} style={{ marginBottom: "10px" }} />
          <h3>Calories</h3>
        </Link>

        <Link to="/friends" style={cardStyle}>
          <FaShareAlt size={30} style={{ marginBottom: "10px" }} />
          <h3>Friends</h3>
        </Link>

        <Link to="/profile" style={cardStyle}>
          <FaUser size={30} style={{ marginBottom: "10px" }} />
          <h3>Profile</h3>
        </Link>

        <Link to="/food-tracker" style={cardStyle}>
          <FaUtensils size={30} style={{ marginBottom: "10px" }} />
          <h3>Food Tracker</h3>
        </Link>
      </div>
    </div>
  );
}
