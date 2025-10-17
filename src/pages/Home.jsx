import React, { useState, useEffect, useRef } from "react";
import {
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchGenres,
  mapGenres,
} from "../services/tmdbApi";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  const featuredRef = useRef(null);
  const trendingRef = useRef(null);
  const topRatedRef = useRef(null);

  // Fetch genres and movies
  useEffect(() => {
    const loadData = async () => {
      const genreList = await fetchGenres();
      setGenres(genreList);

      // Featured / Trending
      const popular = await fetchPopularMovies(1);
      const mappedPopular = popular.map((m) => ({
        ...m,
        genre: Array.isArray(m.genre_ids)
          ? mapGenres(m.genre_ids, genreList)
          : [],
        poster: m.poster_path
          ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
          : "https://via.placeholder.com/300x450?text=No+Image",
      }));
      setFeaturedMovies(mappedPopular.slice(0, 5)); // top 5 for featured
      setTrendingMovies(mappedPopular);

      // Top Rated
      const topRated = await fetchTopRatedMovies(1);
      const mappedTopRated = topRated.map((m) => ({
        ...m,
        genre: Array.isArray(m.genre_ids)
          ? mapGenres(m.genre_ids, genreList)
          : [],
        poster: m.poster_path
          ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
          : "https://via.placeholder.com/300x450?text=No+Image",
      }));
      setTopRatedMovies(mappedTopRated);
    };

    loadData();
  }, []);

  // Auto-scroll for all carousels
  useEffect(() => {
    const intervals = [];

    const refs = [featuredRef, trendingRef, topRatedRef];
    refs.forEach((ref) => {
      const interval = setInterval(() => {
        if (ref.current) {
          ref.current.scrollBy({ left: 320, behavior: "smooth" });
        }
      }, 4000);
      intervals.push(interval);
    });

    return () => intervals.forEach((i) => clearInterval(i));
  }, []);

  // Scroll handler for manual arrows
  const scroll = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({ left: direction * 320, behavior: "smooth" });
    }
  };

  // Render horizontal movie section
  const renderMovieSection = (title, movies, ref) => (
    <div className="mb-4">
      <h4 className="mb-2">{title}</h4>
      <div className="position-relative">
        <div
          ref={ref}
          className="d-flex gap-3 overflow-auto pb-3"
          style={{ scrollBehavior: "smooth" }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="flex-shrink-0"
              style={{ minWidth: 200, maxWidth: 200 }}
            >
              <MovieCard movie={movie} small={true} fixedHeight />
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => scroll(ref, -1)}
          className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
          style={{ opacity: 0.7 }}
        >
          ◀
        </button>
        <button
          onClick={() => scroll(ref, 1)}
          className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
          style={{ opacity: 0.7 }}
        >
          ▶
        </button>
      </div>
    </div>
  );

  return (
    <div className="container mt-3">
      {/* Featured Carousel */}
      <div className="mb-5">
        <h4 className="mb-2">Featured Movies</h4>
        <div className="position-relative">
          <div
            ref={featuredRef}
            className="d-flex gap-3 overflow-auto pb-3"
            style={{ scrollBehavior: "smooth" }}
          >
            {featuredMovies.map((movie) => (
              <div
                key={movie.id}
                className="flex-shrink-0"
                style={{ minWidth: 320, maxWidth: 320 }}
              >
                <MovieCard movie={movie} small={false} fixedHeight />
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll(featuredRef, -1)}
            className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
            style={{ opacity: 0.7 }}
          >
            ◀
          </button>
          <button
            onClick={() => scroll(featuredRef, 1)}
            className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
            style={{ opacity: 0.7 }}
          >
            ▶
          </button>
        </div>
      </div>

      {/* Trending & Top Rated Sections */}
      {renderMovieSection("Trending Now", trendingMovies, trendingRef)}
      {renderMovieSection("Top Rated", topRatedMovies, topRatedRef)}
    </div>
  );
}
