import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",

  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    accept: "application/json",
  },
});

export default api;

//https://api.themoviedb.org/3/movie/popular?api_key=5156f484418855a59edbfad81c3b7ac9&language=pt-BR
