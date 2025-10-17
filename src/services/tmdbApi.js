import axios from "axios";

const API_KEY = "9393ca9b4e29e71c35ca513a3518db21"; // replace with your TMDb API key
const BASE_URL = "https://api.themoviedb.org/3";

// Fetch popular movies
export const fetchPopularMovies = async (page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/popular`, {
      params: { api_key: API_KEY, language: "en-US", page },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    return [];
  }
};

// Fetch top-rated movies
export const fetchTopRatedMovies = async (page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/top_rated`, {
      params: { api_key: API_KEY, language: "en-US", page },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching top-rated movies:", error);
    return [];
  }
};

// Search movies
export const searchMovies = async (query, page = 1) => {
  if (!query) return [];
  try {
    const response = await axios.get(`${BASE_URL}/search/movie`, {
      params: { api_key: API_KEY, language: "en-US", query, page },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error searching movies:", error);
    return [];
  }
};

// Fetch movie genres
export const fetchGenres = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/genre/movie/list`, {
      params: { api_key: API_KEY, language: "en-US" },
    });
    return response.data.genres;
  } catch (error) {
    console.error("Error fetching genres:", error);
    return [];
  }
};

// Map genre IDs to names
export const mapGenres = (genreIds, allGenres) => {
  return genreIds.map((id) => {
    const genre = allGenres.find((g) => g.id === id);
    return genre ? genre.name : "Unknown";
  });
};

export const fetchSimilarMovies = async (movieId) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/${movieId}/similar`, {
      params: { api_key: API_KEY, language: "en-US", page: 1 },
    });
    return response.data.results || [];
  } catch (error) {
    console.error("Error fetching similar movies:", error);
    return [];
  }
};

// Fetch movie details including videos (trailers)
export const fetchMovieDetails = async (movieId) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/${movieId}`, {
      params: {
        api_key: API_KEY,
        language: "en-US",
        append_to_response: "videos", // must include videos
      },
    });

    // Ensure videos object exists
    const movie = response.data;
    if (!movie.videos) {
      movie.videos = { results: [] };
    }
    return movie;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};
