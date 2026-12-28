import api from "./api.js";

export async function getPopularMovies() {
  const response = await api.get("/movie/popular", {
    params: {
      language: "pt-BR",
    },
  });

  return response.data.results;
}
