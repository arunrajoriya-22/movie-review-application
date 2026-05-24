import api from './api'

const reviewService = {
  /**
   * Get all reviews for a specific movie
   */
  getReviewsByMovie: (movieId) => api.get(`/api/reviews/movie/${movieId}`),

  /**
   * Get all reviews by a specific user
   */
  getReviewsByUser: (userId) => api.get(`/api/reviews/user/${userId}`),

  /**
   * Get all reviews (admin / recent feed)
   */
  getAllReviews: (params = {}) => api.get('/api/reviews', { params }),

  /**
   * Create a new review
   * @param {{ movieId, rating, body }} reviewData
   */
  createReview: (reviewData) => api.post('/api/reviews', reviewData),

  /**
   * Update an existing review
   */
  updateReview: (id, reviewData) => api.put(`/api/reviews/${id}`, reviewData),

  /**
   * Delete a review
   */
  deleteReview: (id) => api.delete(`/api/reviews/${id}`),

  /**
   * Like / upvote a review
   */
  likeReview: (id) => api.post(`/api/reviews/${id}/like`),
}

export default reviewService
