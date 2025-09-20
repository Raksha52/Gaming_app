import api from "./apiClient";

export const fetchLeaderboard = async () => {
  const res = await api.get("/scores/leaderboard");
  return res.data;
};

export const postScore = async (gameId, score, playerName) => {
  const res = await api.post(`/scores/${gameId}`, { score, playerName });
  return res.data;
};
