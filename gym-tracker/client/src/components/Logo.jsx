import React from "react";
import { Link } from "react-router-dom";
import "./Logo.css"; // <-- changed to Logo.css

export default function Logo() {
  return (
    <Link to="/" className="logo">
      <span className="logo-g">G</span>
      <span className="logo-t">T</span>
    </Link>
  );
}
