import { Link } from "react-router-dom"; 
import { FaHome, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import "../App.css"; 

export default function HomePage() {
  return (
    <main className="homepage-container">
      {/* Top-right Navigation Links */}
      <div className="top-right-links">
        <Link to="/" className="btn-link">
          <FaHome className="icon" /> Home
        </Link> 
        <Link to="/login" className="btn-link"> 
          <FaSignInAlt className="icon" /> Login
        </Link>
        <Link to="/signup" className="btn-link"> 
          <FaUserPlus className="icon" /> Signup
        </Link>
      </div> 

      {/* Heading */}
      <h1 className="homepage-title fade-in"> 
        Welcome to <span>GymTracer</span> 
      </h1>

      {/* Tagline */}
      <p className="homepage-tagline fade-in delay-1s">
        Your ultimate workout tracker — lift, track, and conquer.
      </p> 

      {/* Gym Illustration */}
      <div
        className="gym-illustration fade-in delay-2s"
        style={{ backgroundImage: "url('/assets/gymdumb.jpg')" }}
      ></div>
    </main>
  );
}
