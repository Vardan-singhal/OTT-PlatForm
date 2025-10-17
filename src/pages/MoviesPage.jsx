import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { fetchPopularMovies, fetchGenres, mapGenres } from "../services/tmdbApi";

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const genreList = await fetchGenres();
      setGenres(genreList);

      const popular = await fetchPopularMovies(page);
      const mapped = popular.map((m) => ({
        ...m,
        genre: Array.isArray(m.genre_ids) ? mapGenres(m.genre_ids, genreList) : [],
        poster: m.poster_path
          ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
          : "https://via.placeholder.com/300x450?text=No+Image",
      }));
      setMovies((prev) => [...prev, ...mapped]);
      setLoading(false);
    };
    loadData();
  }, [page]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 500 &&
        !loading
      ) {
        setPage((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <div className="container mt-3 d-flex flex-wrap gap-3 justify-content-center">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
      {loading && <div className="w-100 text-center my-3">Loading...</div>}
    </div>
  );
}
