import React, { useEffect, useState, useContext } from "react";
import { UserContext } from "../UserContext";
import { motion } from "framer-motion";

export default function Friends() {
  const { allUsers } = useContext(UserContext);
  const [displayUsers, setDisplayUsers] = useState([]);

  useEffect(() => {
    if (!allUsers || allUsers.length === 0) return;
    const sorted = [...allUsers].sort((a, b) => {
      if (b.workouts !== a.workouts) return b.workouts - a.workouts;
      if (b.streak !== a.streak) return b.streak - a.streak;
      return b.calories - a.calories;
    });
    setDisplayUsers(sorted);
  }, [allUsers]);

  const top3 = displayUsers.slice(0, 3);
  const others = displayUsers.slice(3);

  const getMedalColor = (idx) => idx === 0 ? "#FFD700" : idx === 1 ? "#C0C0C0" : idx === 2 ? "#CD7F32" : "#fff";
  const getMedalEmoji = (idx) => idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "";

  return (
    <div style={{ minHeight: "100vh", padding: "20px", background: "linear-gradient(to bottom, #2d1b4e, #000)", color: "white", textAlign: "center" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "20px" }}>👑 Leaderboard</h1>

      {/* Top 3 */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginBottom: "40px" }}>
        {top3.map((user, idx) => (
          <motion.div key={user._id} whileHover={{ scale: 1.05 }} style={{ padding: "20px", borderRadius: "15px", width: "150px", textAlign: "center", color: "black", boxShadow: "0 4px 12px rgba(0,0,0,0.5)", background: getMedalColor(idx) }}>
            <div style={{ fontSize: "2rem" }}>{getMedalEmoji(idx)}</div>
            <strong>{user.username}</strong>
           
            <p>
              💪 {user.workouts} | 🔥 {user.streak}d | ⚡ {user.calories}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Other Users */}
      <h2 style={{ marginTop: "40px" }}>Other Users</h2>
      {others.length === 0 ? (
        <p>No other users found.</p>
      ) : (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          {others.map((user, idx) => (
            <motion.div
              key={user._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
              style={{
                background: "#1a0a2e",
                padding: "15px",
                margin: "10px 0",
                borderRadius: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
              }}
            >
              <strong>{user.username}</strong>
              <p style={{ fontSize: "12px", color: "#ccc" }}>
                💪 {user.workouts} Workouts | 🔥 {user.streak} Day Streak | ⚡ {user.calories} Cal
              </p>
              <span style={{ fontWeight: "bold", color: "#ff6ec7" }}>#{idx + 4}</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
