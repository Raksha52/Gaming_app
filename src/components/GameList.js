import React from "react";
import GameCard from "./GameCard";

export default function GameList({ games }) {
  if (!games || games.length === 0) return <p>No games found.</p>;
  return (
    <div className="game-list">
      {games.map((g) => <GameCard key={g.id} game={g} />)}
    </div>
  );
}
