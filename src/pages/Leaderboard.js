import React, { useEffect, useState } from "react";
import { fetchLeaderboard } from "../api/scores";

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    fetchLeaderboard().then(setLeaders).catch(console.error);
  }, []);

  return (
    <div className="container">
      <h1>Leaderboard</h1>
      {leaders.length === 0 ? (
        <p>No scores yet.</p>
      ) : (
        <ul>
          {leaders.map((l, i) => (
            <li key={i}>{i + 1}. {l.playerName} - {l.score}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
