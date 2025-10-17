// Watchlist
const WATCHLIST_KEY = "watchlist";

export const getWatchlist = () => {
  const data = localStorage.getItem(WATCHLIST_KEY);
  return data ? JSON.parse(data) : [];
};

export const addToWatchlist = (movie) => {
  const list = getWatchlist();
  if (!list.find((m) => m.id === movie.id)) {
    list.push(movie);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
  }
};

export const removeFromWatchlist = (movieId) => {
  const list = getWatchlist().filter((m) => m.id !== movieId);
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
};

// Reviews
const REVIEWS_KEY = "reviews";

export const getReviews = (movieId) => {
  const data = localStorage.getItem(REVIEWS_KEY);
  const reviews = data ? JSON.parse(data) : {};
  return reviews[movieId] || [];
};

export const addReview = (movieId, review) => {
  const data = localStorage.getItem(REVIEWS_KEY);
  const reviews = data ? JSON.parse(data) : {};
  if (!reviews[movieId]) reviews[movieId] = [];
  reviews[movieId].push(review);
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
};
