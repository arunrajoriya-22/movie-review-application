import axios from 'axios'

// ─── Axios Instance ───────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// ─── Request Interceptor — Attach JWT ────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cineverse_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ─── Response Interceptor — Handle 401 ──────────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid → clear session
      localStorage.removeItem('cineverse_token')
      localStorage.removeItem('cineverse_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
