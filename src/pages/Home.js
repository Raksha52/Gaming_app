import React, { useEffect, useState } from "react";
import { fetchGames } from "../api/games";
import GameList from "../components/GameList";

export default function Home() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetchGames().then(setGames).catch(console.error);
  }, []);

  return (
    <div className="container">
      <h1>Welcome to Gaming Portal</h1>
      <GameList games={games} />
    </div>
  );
}
