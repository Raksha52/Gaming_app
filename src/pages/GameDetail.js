import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchGameById } from "../api/games";
import { postScore } from "../api/scores";

export default function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [score, setScore] = useState("");

  useEffect(() => {
    fetchGameById(id).then(setGame).catch(console.error);
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await postScore(id, score, "Anonymous");
    alert("Score submitted!");
  };

  if (!game) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>{game.title}</h1>
      <p>{game.description}</p>
      <a href={game.playUrl || "#"} target="_blank" rel="noreferrer">Play Game</a>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Your score"
        />
        <button type="submit">Submit Score</button>
      </form>
    </div>
  );
}
