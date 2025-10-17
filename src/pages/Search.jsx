import React, { useState, useEffect } from "react";
import { searchMovies, fetchGenres, mapGenres } from "../services/tmdbApi";
import MovieCard from "../components/MovieCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const loadGenres = async () => {
      const genreList = await fetchGenres();
      setGenres(genreList);
    };
    loadGenres();
  }, []);

  // Fetch movies on query change or page change
  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }

    const loadMovies = async () => {
      const results = await searchMovies(query, page);
      const mapped = results.map((movie) => ({
        ...movie,
        genre: Array.isArray(movie.genre_ids)
          ? mapGenres(movie.genre_ids, genres)
          : [],
        poster: movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : "https://via.placeholder.com/300x450?text=No+Image",
      }));
      setMovies((prev) => (page === 1 ? mapped : [...prev, ...mapped]));
    };

    loadMovies();
  }, [query, page, genres]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 500 &&
        movies.length > 0
      ) {
        setPage((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [movies]);

  return (
    <div className="container mt-3">
      <input
        type="text"
        placeholder="Search movies..."
        className="form-control mb-3"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1); // reset page when query changes
        }}
      />

      <div className="d-flex flex-wrap gap-3 justify-content-center">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
