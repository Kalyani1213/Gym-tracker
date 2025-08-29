import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

const defaultUser = {
  _id: "",
  name: "",
  username: "",
  email: "",
  weight: 0,
  age: 0,
  gender: "male",
  workouts: 0,
  calories: 0,
  streak: 0,
  lastWorkoutDate: "",
  lastCalorieLog: "",
  workoutsLog: [],
};

export const UserContext = createContext({
  user: defaultUser,
  setUser: () => {},
  allUsers: [],
  fetchUserData: () => {},
  logout: () => {},
});

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(defaultUser);
  const [allUsers, setAllUsers] = useState([]);

  // Fetch single user data from backend
  const fetchUserData = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/users/${userId}`);
      const userData = res.data;

      const updatedUser = {
        _id: userData._id,
        name: userData.name || "",
        username: userData.username || userData.name || "",
        email: userData.email,
        weight: userData.weight || 0,
        age: userData.age || 0,
        gender: userData.gender || "male",
        workouts: userData.workouts || 0,
        calories: userData.calories || 0,
        streak: userData.streak || 0,
        lastWorkoutDate: userData.lastWorkoutDate || "",
        lastCalorieLog: userData.lastCalorieLog || "",
        workoutsLog: userData.workoutsLog || [],
      };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (err) {
      console.error("Failed to fetch user data:", err);
    }
  };

  // Load user from localStorage only if user is not already set
  useEffect(() => {
    if (!user || !user._id) {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (err) {
          console.error("Failed to parse user from localStorage:", err);
        }
      }
    }
  }, [user]);

  // Logout function
  const logout = () => {
    setUser(defaultUser);
    localStorage.removeItem("user");
  };

  // Fetch all users for leaderboard
  const fetchAllUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users/all");
      if (res.data && Array.isArray(res.data)) {
        const normalized = res.data.map((u) => ({
          ...u,
          username: u.username || u.name || "User",
          workouts: u.workouts || 0,
          calories: u.calories || 0,
          streak: u.streak || 0,
        }));
        setAllUsers(normalized);
      }
    } catch (err) {
      console.error("Failed to fetch all users:", err);
    }
  };

  useEffect(() => {
    fetchAllUsers();
    const interval = setInterval(fetchAllUsers, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <UserContext.Provider
      value={{ user, setUser, allUsers, fetchUserData, logout }}
    >
      {children}
    </UserContext.Provider>
  );
};
