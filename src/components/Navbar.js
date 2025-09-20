import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"; // optional, if you want separate css

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">🎮 GamingApp</Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}
