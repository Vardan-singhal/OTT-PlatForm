import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, small }) {
  return (
    <div
      className={`movie-card p-2 ${small ? "flex-shrink-0" : ""}`}
      style={{ width: small ? 140 : 200 }}
    >
      <div className="position-relative">
        <img
          src={
            movie.poster
              ? movie.poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.title || "Movie Poster"}
          className="movie-thumb"
          style={{ width: "100%", borderRadius: "5px" }}
        />
      </div>
      <div className="mt-2">
        <div style={{ fontWeight: 600 }}>{movie.title || "Untitled"}</div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          {Array.isArray(movie.genre)
            ? movie.genre.join(", ")
            : movie.genre || "N/A"}
        </div>
        <div className="d-flex justify-content-between align-items-center mt-1">
          <div className="badge bg-dark text-light">
            {typeof movie.vote_average === "number"
              ? movie.vote_average.toFixed(1)
              : "N/A"}
          </div>
          <Link
            to={`/movie/${movie.id}`}
            className="btn btn-sm btn-outline-light"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
