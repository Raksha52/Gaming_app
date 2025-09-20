import React from "react";
import { Link } from "react-router-dom";

export default function GameCard({ game }) {
  return (
    <div className="game-card">
      <img src={game.thumbnailUrl || "/placeholder.png"} alt={game.title} />
      <h3>{game.title}</h3>
      <p>{game.description || "No description."}</p>
      <div className="actions">
        <Link to={`/game/${game.id}`} className="btn">Play</Link>
      </div>
    </div>
  );
}
