import api from './api'

const movieService = {
  /**
   * Get paginated list of movies
   */
  getMovies: (params = {}) =>
    api.get('/api/movies', { params }),

  /**
   * Get a single movie by ID
   */
  getMovieById: (id) => api.get(`/api/movies/${id}`),

  /**
   * Search movies by title/genre
   */
  searchMovies: (query) =>
    api.get('/api/movies/search', { params: { query } }),

  /**
   * Get movies by genre
   */
  getMoviesByGenre: (genre) =>
    api.get('/api/movies', { params: { genre } }),

  /**
   * Get trending movies
   */
  getTrending: () => api.get('/api/movies/trending'),

  /**
   * Add a new movie (admin)
   */
  addMovie: (movieData) => api.post('/api/movies', movieData),

  /**
   * Update movie (admin)
   */
  updateMovie: (id, movieData) => api.put(`/api/movies/${id}`, movieData),

  /**
   * Delete movie (admin)
   */
  deleteMovie: (id) => api.delete(`/api/movies/${id}`),
}

export default movieService
