// ─── Movie Genres ─────────────────────────────────────────────
export const GENRES = [
  'All', 'Action', 'Adventure', 'Animation', 'Comedy', 'Crime',
  'Documentary', 'Drama', 'Fantasy', 'Horror', 'Mystery',
  'Romance', 'Sci-Fi', 'Thriller', 'Western',
]

// ─── Rating Labels ────────────────────────────────────────────
export const RATING_LABELS = {
  1: 'Terrible',
  2: 'Poor',
  3: 'Average',
  4: 'Good',
  5: 'Excellent',
}

// ─── Review Sort Options ─────────────────────────────────────
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'highest', label: 'Highest Rating' },
  { value: 'lowest', label: 'Lowest Rating' },
  { value: 'popular', label: 'Most Liked' },
]

// ─── Mock Trending Movies ─────────────────────────────────────
// Used for UI demonstration when the backend is offline
export const MOCK_MOVIES = [
  {
    id: 1,
    title: 'Dune: Part Two',
    genre: 'Sci-Fi',
    year: 2024,
    rating: 4.7,
    reviewCount: 2341,
    posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    director: 'Denis Villeneuve',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
  },
  {
    id: 2,
    title: 'Oppenheimer',
    genre: 'Drama',
    year: 2023,
    rating: 4.8,
    reviewCount: 5621,
    posterUrl: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg',
    director: 'Christopher Nolan',
    description: 'The story of J. Robert Oppenheimer and his role in the development of the atomic bomb.',
  },
  {
    id: 3,
    title: 'Poor Things',
    genre: 'Fantasy',
    year: 2023,
    rating: 4.5,
    reviewCount: 1893,
    posterUrl: 'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXIbpAlY7YANrqH.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/7SHFOPlGYbEJJbGPPT0BJEZ7z2l.jpg',
    director: 'Yorgos Lanthimos',
    description: 'Bella Baxter is brought back to life by the brilliant and unorthodox scientist Dr. Godwin Baxter.',
  },
  {
    id: 4,
    title: 'The Zone of Interest',
    genre: 'Drama',
    year: 2023,
    rating: 4.3,
    reviewCount: 982,
    posterUrl: 'https://image.tmdb.org/t/p/w500/hUu9zyZmKqjHMHPNRpLgkf5MRXA.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/tgBrmfCINGJbmN8kzUEJJE2o5oJ.jpg',
    director: 'Jonathan Glazer',
    description: 'The commandant of Auschwitz, Rudolf Höss, and his wife strive to build a dream life for their family.',
  },
  {
    id: 5,
    title: 'Interstellar',
    genre: 'Sci-Fi',
    year: 2014,
    rating: 4.9,
    reviewCount: 12045,
    posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
    director: 'Christopher Nolan',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
  },
  {
    id: 6,
    title: 'Parasite',
    genre: 'Thriller',
    year: 2019,
    rating: 4.8,
    reviewCount: 8934,
    posterUrl: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',
    director: 'Bong Joon-ho',
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
  },
  {
    id: 7,
    title: 'The Batman',
    genre: 'Action',
    year: 2022,
    rating: 4.4,
    reviewCount: 7211,
    posterUrl: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/5P8SmMzSNYikXpxil6BYzJ16611.jpg',
    director: 'Matt Reeves',
    description: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate.',
  },
  {
    id: 8,
    title: 'Everything Everywhere',
    genre: 'Comedy',
    year: 2022,
    rating: 4.6,
    reviewCount: 9823,
    posterUrl: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    bannerUrl: 'https://image.tmdb.org/t/p/original/8Y43POKjjqroLS3yDsRDJqmHq3C.jpg',
    director: 'Daniels',
    description: 'An aging Chinese immigrant is swept up in an insane adventure, in which she alone can save what\'s important to her.',
  },
]

// ─── API Endpoints ────────────────────────────────────────────
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    PROFILE: '/api/users/profile',
  },
  MOVIES: {
    BASE: '/api/movies',
    TRENDING: '/api/movies/trending',
    SEARCH: '/api/movies/search',
  },
  REVIEWS: {
    BASE: '/api/reviews',
    BY_MOVIE: (id) => `/api/reviews/movie/${id}`,
    BY_USER: (id) => `/api/reviews/user/${id}`,
    LIKE: (id) => `/api/reviews/${id}/like`,
  },
}
