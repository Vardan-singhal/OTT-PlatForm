import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './NavBar'
import Home from './pages/Home'
import MoviesPage from './pages/MoviesPage'
import MovieDetails from './pages/MovieDetails'
import WatchlistPage from './pages/WatchlistPage'


export default function App(){
return (
<div className="app dark-theme">
<NavBar />
<main className="container-fluid px-3 px-md-5">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/movies" element={<MovieListPage/>} />
<Route path="/movie/:id" element={<MovieDetails/>} />
<Route path="/watchlist" element={<WatchlistPage/>} />
<Route path="/movies" element={<MoviesPage />} />
        {/* Add other routes like movie details, search, watchlist, etc. */}
     
</Routes>
</main>
<footer className="ott-footer text-center text-muted py-4">
<div>© {new Date().getFullYear()} MyOTT — Built with ❤️</div>
</footer>
</div>
)
}