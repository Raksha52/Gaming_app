import React, { useEffect, useState } from "react";
import { fetchGames } from "../api/games";
import { fetchLeaderboard } from "../api/scores";
import GameList from "../components/GameList";

export default function Dashboard() {
  const [games, setGames] = useState([]);
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    fetchGames().then(setGames).catch(console.error);
    fetchLeaderboard().then(setLeaders).catch(console.error);
  }, []);

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <GameList games={games} />

      <h2>Top Scores</h2>
      {leaders.length === 0 ? (
        <p>No scores yet.</p>
      ) : (
        <ul>
          {leaders.map((l, i) => (
            <li key={i}>{l.playerName || "Player"} - {l.score}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
