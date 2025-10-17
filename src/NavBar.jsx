import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { searchMovies, fetchGenres, mapGenres } from "./services/tmdbApi";

export default function NavBar() {
  const [q, setQ] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [genres, setGenres] = useState([]);
  const nav = useNavigate();
  const ref = useRef();

  useEffect(() => {
    const loadGenres = async () => {
      const genreList = await fetchGenres();
      setGenres(genreList);
    };
    loadGenres();
  }, []);

  useEffect(() => {
    if (!q) return setSuggestions([]);
    let mounted = true;

    searchMovies(q, 1).then((res) => {
      if (mounted) {
        const mapped = res.slice(0, 8).map((m) => ({
          ...m,
          genre: mapGenres(m.genre_ids, genres),
          poster: m.poster_path
            ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
            : "",
        }));
        setSuggestions(mapped);
      }
    });

    return () => (mounted = false);
  }, [q, genres]);

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setSuggestions([]);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const doSearch = (term) => {
    setSuggestions([]);
    nav(`/search?query=${encodeURIComponent(term)}`);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
      <div className="container-fluid align-items-center">
        <Link className="navbar-brand me-3" to="/">
          MyOTT
        </Link>

        <div className="d-flex align-items-center header-search position-relative" ref={ref}>
          <input
            className="form-control form-control-dark me-2"
            placeholder="Search movies, genres, actors..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") doSearch(q); }}
          />
          {suggestions.length > 0 && (
            <div className="suggestions mt-1 bg-dark p-2 rounded shadow position-absolute" style={{ top: "100%", left: 0, zIndex: 1000 }}>
              {suggestions.map((s) => (
                <div key={s.id} className="suggestion-item d-flex align-items-center mb-2" onClick={() => doSearch(s.title)} style={{ cursor: "pointer" }}>
                  <img src={s.poster} alt={s.title} style={{ width: 42, height: 60, objectFit: "cover", borderRadius: 6, marginRight: 10 }} />
                  <div>
                    <div style={{ fontWeight: 600 }}>{s.title}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>{Array.isArray(s.genre) ? s.genre.join(", ") : s.genre || "N/A"}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="d-flex ms-3 gap-2">
          <Link to="/movies" className="btn btn-sm btn-outline-light">All Movies</Link>
          <Link to="/watchlist" className="btn btn-sm" style={{ background: "var(--glass)", color: "#fff" }}>Watchlist</Link>
        </div>
      </div>
    </nav>
  );
}
