import api from "./apiClient";

export const fetchGames = async () => {
  const res = await api.get("/games");
  return res.data;
};

export const fetchGameById = async (id) => {
  const res = await api.get(`/games/${id}`);
  return res.data;
};
