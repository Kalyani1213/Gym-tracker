import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Calories from "./pages/Calories";
import FoodTracker from "./pages/FoodTracker";
import Profile from "./pages/Profile";
import GymDiet from "./pages/GymDiet";
import JunkFoods from "./pages/JunkFoods";
import DailyDietPlan from "./pages/DailyDietPlan";
import SmartTips from "./pages/SmartTips";
import Compare from "./pages/Compare";
import Friends from "./pages/Friends";
import { UserProvider } from "./UserContext";
import Logo from "./components/Logo"; // import your Logo component

export default function App() {
  return (
    <UserProvider>
      <Router>
        {/* Logo outside Routes so it shows on all pages */}
        <Logo />  

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/calories" element={<Calories />} />
          <Route path="/food-tracker" element={<FoodTracker />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/gym-diet" element={<GymDiet />} />
          <Route path="/junk-foods" element={<JunkFoods />} />
          <Route path="/daily-diet-plan" element={<DailyDietPlan />} />
          <Route path="/smart-tips" element={<SmartTips />} />
          <Route path="/compare/:userId/:friendId" element={<Compare />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </Router>
    </UserProvider>
  );
}
