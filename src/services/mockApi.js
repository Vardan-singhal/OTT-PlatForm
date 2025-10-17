import moviesData from "./moviesData";

const PAGE_SIZE = 12;

export function fetchMovies({ page = 1, query = "", category = "" }) {
  // simulate network latency
  return new Promise((resolve) => {
    setTimeout(() => {
      let pool = moviesData;
      if (query) {
        const q = query.toLowerCase();
        pool = pool.filter(
          (m) =>
            m.title.toLowerCase().includes(q) ||
            m.genre.join(",").toLowerCase().includes(q) ||
            (m.cast || []).join(" ").toLowerCase().includes(q)
        );
      }
      if (category) {
        if (category === "Top Rated")
          pool = pool.sort((a, b) => b.rating - a.rating);
        if (category === "Recently Added")
          pool = pool.sort(
            (a, b) => new Date(b.released) - new Date(a.released)
          );
      }
      const start = (page - 1) * PAGE_SIZE;
      const items = pool.slice(start, start + PAGE_SIZE);
      const hasMore = start + PAGE_SIZE < pool.length;
      resolve({ items, hasMore });
    }, 500 + Math.random() * 300);
  });
}

export function getMovieById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(moviesData.find((m) => m.id === id) || null);
    }, 300);
  });
}

export { PAGE_SIZE };
