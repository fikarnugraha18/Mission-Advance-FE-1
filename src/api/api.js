import axios from "axios";

const BASE_URL = "http://localhost:3001";

const normalizeMovie = (movie) => ({
  id: movie.id,
  title: movie.title,
  image: movie.image,
  rating: movie.rating,
  age: movie.age,
  badge: movie.badge,
  episodes: movie.episodes,
  trailer: movie.trailer || movie.trailerUrl,
  description: movie.description,
  progress: movie.progress,
});

export const fetchContinue = async () => {
  const res = await axios.get(`${BASE_URL}/ContinueWatching`);
  return res.data.map(normalizeMovie);
};

export const createContinue = async (movie) => {
  const res = await axios.post(`${BASE_URL}/ContinueWatching`, movie);
  return normalizeMovie(res.data);
};

export const deleteContinue = async (id) => {
  return axios.delete(`${BASE_URL}/ContinueWatching/${id}`);
};

export const updateContinue = async (id, data) => {
  const res = await axios.patch(`${BASE_URL}/ContinueWatching/${id}`, data);
  return normalizeMovie(res.data);
};

export const fetchTop = async () => {
  const res = await axios.get(`${BASE_URL}/topMovies`);
  return res.data.map(normalizeMovie);
};

export const fetchTrending = async () => {
  const res = await axios.get(`${BASE_URL}/trendingMovies`);
  return res.data.map(normalizeMovie);
};

export const fetchNew = async () => {
  const res = await axios.get(`${BASE_URL}/newRelease`);
  return res.data.map(normalizeMovie);
};
