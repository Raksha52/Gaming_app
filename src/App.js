import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import GameDetail from "./pages/GameDetail";
import Leaderboard from "./pages/Leaderboard";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/game/:id" element={<GameDetail />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<h2 style={{ padding: 20 }}>404 - Not Found</h2>} />
      </Routes>
    </>
  );
}

export default App;
