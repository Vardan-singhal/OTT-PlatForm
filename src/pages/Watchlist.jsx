import React, { useState, useEffect } from "react";
import { getWatchlist, removeFromWatchlist } from "../utils/localStorage";
import MovieCard from "../components/MovieCard";

export default function Watchlist() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(getWatchlist());
  }, []);

  const handleRemove = (id) => {
    removeFromWatchlist(id);
    setMovies(getWatchlist());
  };

  if (!movies.length) return <div className="text-center mt-4">Your watchlist is empty.</div>;

  return (
    <div className="container mt-3">
      <h3>Your Watchlist</h3>
      <div className="d-flex flex-wrap gap-3 mt-3">
        {movies.map((movie) => (
          <div key={movie.id} className="position-relative">
            <MovieCard movie={movie} />
            <button
              className="btn btn-sm btn-danger position-absolute top-0 end-0 m-1"
              onClick={() => handleRemove(movie.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
