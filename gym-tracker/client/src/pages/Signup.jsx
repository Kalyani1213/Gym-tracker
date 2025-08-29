import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext"; // ✅ import context

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setUser, fetchUserData } = useContext(UserContext); // ✅ use context

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (res.status === 201) {
        // ✅ Clear previous user data
        localStorage.removeItem("user");
        localStorage.removeItem("loggedUser");
        localStorage.removeItem("name");
        localStorage.removeItem("email");
        localStorage.removeItem("token");

        // ✅ New user object
        const loggedUser = {
          _id: data._id,
          username: data.username || username,
          name: data.name || data.username || username,
          email: data.email,
          workouts: data.workouts || 0,
          calories: data.calories || 0,
          streak: data.streak || 0,
          lastWorkoutDate: data.lastWorkoutDate || "",
          lastCalorieLog: data.lastCalorieLog || "",
          workoutsLog: data.workoutsLog || [],
        };

        // ✅ Update context
        setUser(loggedUser);

        // ✅ Save to localStorage for refresh
        localStorage.setItem("user", JSON.stringify(loggedUser));
        localStorage.setItem("loggedUser", JSON.stringify(loggedUser));
        localStorage.setItem("name", loggedUser.username);
        localStorage.setItem("email", loggedUser.email);
        localStorage.setItem("token", data.token || "");

        // ✅ Optionally fetch fresh backend data
        fetchUserData(loggedUser._id);

        navigate("/dashboard");
      } else {
        setError(data.message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to bottom, #2d1b4e, #000000)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        autoComplete="on"
        style={{
          background: "rgba(255,255,255,0.1)",
          padding: "2rem",
          borderRadius: "10px",
          color: "white",
          width: "300px",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Signup</h2>
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <label>
          Username:
          <input
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "5px",
              border: "none",
              marginTop: "5px",
            }}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "5px",
              border: "none",
              marginTop: "5px",
            }}
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            autoComplete="new-password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "5px",
              border: "none",
              marginTop: "5px",
            }}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "8px",
            backgroundColor: "#d946ef",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Signing up..." : "Signup"}
        </button>
      </form>
    </div>
  );
}
