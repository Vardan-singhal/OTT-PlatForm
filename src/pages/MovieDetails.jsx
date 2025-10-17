import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import ReactPlayer from "react-player";
import {
  fetchMovieDetails,
  fetchGenres,
  mapGenres,
  fetchSimilarMovies, // new function we'll create
} from "../services/tmdbApi";
import { addToWatchlist } from "../utils/localStorage";
import MovieCard from "../components/MovieCard";
import ReviewBox from "../components/ReviewBox";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [allGenres, setAllGenres] = useState([]);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const relatedRef = useRef();

  useEffect(() => {
    const loadData = async () => {
      const genres = await fetchGenres();
      setAllGenres(genres);

      const data = await fetchMovieDetails(id);
      if (data) {
        data.genre = mapGenres(
          Array.isArray(data.genres) ? data.genres.map((g) => g.id) : [],
          genres
        );
        data.poster = data.poster_path
          ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
          : "https://via.placeholder.com/300x450?text=No+Image";
        setMovie(data);

        // Fetch related movies
        const related = await fetchSimilarMovies(id);
        const mappedRelated = related.map((m) => ({
          ...m,
          genre: Array.isArray(m.genre_ids) ? mapGenres(m.genre_ids, genres) : [],
          poster: m.poster_path
            ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
            : "https://via.placeholder.com/300x450?text=No+Image",
        }));
        setRelatedMovies(mappedRelated);
      }
    };
    loadData();
  }, [id]);

  if (!movie) return <div>Loading...</div>;

  const trailer =
    movie.videos?.results?.find(
      (v) =>
        (v.type === "Trailer" || v.type === "Teaser") &&
        v.site === "YouTube" &&
        v.key
    ) || null;

  const handleAddToWatchlist = (movie) => {
    addToWatchlist(movie);
    alert(`"${movie.title}" added to your Watchlist!`);
  };

  const scroll = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({ left: direction * 320, behavior: "smooth" });
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Movie Poster */}
        <div className="col-md-4 mb-3">
          <img
            src={movie.poster}
            alt={movie.title || "Movie Poster"}
            className="img-fluid rounded"
          />
        </div>

        {/* Movie Details */}
        <div className="col-md-8">
          <h2>{movie.title || "Untitled"}</h2>
          <p>
            <strong>Genres:</strong>{" "}
            {Array.isArray(movie.genre) && movie.genre.length > 0
              ? movie.genre.join(", ")
              : "N/A"}
          </p>
          <p>
            <strong>Release Date:</strong> {movie.release_date || "N/A"}
          </p>
          <p>
            <strong>Rating:</strong>{" "}
            {typeof movie.vote_average === "number"
              ? movie.vote_average.toFixed(1)
              : "N/A"}
          </p>
          <p>{movie.overview || "No overview available."}</p>

          {/* Trailer */}
          {trailer ? (
            <div className="mt-3">
              <h5>Trailer</h5>
              <ReactPlayer
                url={`https://www.youtube.com/watch?v=${trailer.key}`}
                controls
                width="100%"
                height="360px"
              />
            </div>
          ) : (
            <p className="text-muted">Official trailer not available.</p>
          )}

          {/* Buttons */}
          <div className="mt-3 d-flex gap-2">
            <button
              className="btn btn-warning"
              onClick={() => handleAddToWatchlist(movie)}
            >
              Add to Watchlist
            </button>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                movie.title + " trailer"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-danger"
            >
              Play Trailer
            </a>
          </div>

          {/* Review Box */}
          <div className="mt-3">
            <ReviewBox movieId={movie.id} />
          </div>
        </div>
      </div>

      {/* Related Movies Section */}
      {relatedMovies.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-3">Related Movies</h4>
          <div className="position-relative">
            <div
              ref={relatedRef}
              className="d-flex gap-3 overflow-auto pb-3"
              style={{ scrollBehavior: "smooth" }}
            >
              {relatedMovies.map((m) => (
                <div key={m.id} className="flex-shrink-0">
                  <MovieCard movie={m} small={true} />
                </div>
              ))}
            </div>
            <button
              onClick={() => scroll(relatedRef, -1)}
              className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
              style={{ opacity: 0.7 }}
            >
              ◀
            </button>
            <button
              onClick={() => scroll(relatedRef, 1)}
              className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
              style={{ opacity: 0.7 }}
            >
              ▶
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
