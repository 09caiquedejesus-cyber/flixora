import { useState, useEffect } from "react";
import { getPopularMovies } from "../services/movieService.js";

function PopularMovies() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getPopularMovies();
        setMovies(data);
      } catch (error) {
        console.error("Erro ao buscar filmes populares:", error);
      }
    }

    fetchMovies();
  }, []);

  return (
    <div className="container mt-5 popular-movies">
      <h2 className="mb-5">Filmes Populares</h2>

      <div className="row">
        {movies.map((movie) => (
          <div className="col-md-3 mb-4" key={movie.id}>
            <div className="card movie-card h-100">
              {movie.poster_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  className="card-img-top"
                  alt={movie.title}
                />
              )}

              <div className="card-body">
                <h5 className="card-title">{movie.title}</h5>

                <p className="card-text movie-rating">
                  ⭐ {movie.vote_average?.toFixed(1) ?? "N/A"}
                </p>

                <button
                  className="btn btn-danger w-100"
                  onClick={() => setSelectedMovie(movie)}
                >
                  Ver sinopse
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <>
          <div className="modal-backdrop show"></div>

          <div
            className="modal d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedMovie(null)}
          >
            <div
              className="modal-dialog modal-dialog-centered modal-lg"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="modal-content movie-modal">
                <div className="modal-header">
                  <h5 className="modal-title">{selectedMovie.title}</h5>

                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => setSelectedMovie(null)}
                    aria-label="Fechar"
                  ></button>
                </div>

                <div className="modal-body">
                  <p>{selectedMovie.overview || "Sinopse indisponível."}</p>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-danger"
                    onClick={() => setSelectedMovie(null)}
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default PopularMovies;
