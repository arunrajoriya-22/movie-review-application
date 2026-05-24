import api from './api'

const authService = {
  /**
   * Login with email and password
   * @returns { token, user }
   */
  login: (credentials) => api.post('/api/auth/login', credentials),

  /**
   * Register a new user
   * @returns { token, user }
   */
  register: (userData) => api.post('/api/auth/register', userData),

  /**
   * Update user profile
   */
  updateProfile: (profileData) => api.put('/api/users/profile', profileData),

  /**
   * Get current user profile
   */
  getProfile: () => api.get('/api/users/profile'),

  /**
   * Change password
   */
  changePassword: (data) => api.put('/api/users/password', data),
}

export default authService
