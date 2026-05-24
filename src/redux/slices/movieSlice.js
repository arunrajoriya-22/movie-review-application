import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import movieService from '../../services/movieService'
import toast from 'react-hot-toast'

// ─── Async Thunks ────────────────────────────────────────────
export const fetchMovies = createAsyncThunk(
  'movies/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      return await movieService.getMovies(params)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch movies')
    }
  }
)

export const fetchMovieById = createAsyncThunk(
  'movies/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await movieService.getMovieById(id)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Movie not found')
    }
  }
)

export const searchMovies = createAsyncThunk(
  'movies/search',
  async (query, { rejectWithValue }) => {
    try {
      return await movieService.searchMovies(query)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Search failed')
    }
  }
)

export const addMovie = createAsyncThunk(
  'movies/add',
  async (movieData, { rejectWithValue }) => {
    try {
      const data = await movieService.addMovie(movieData)
      toast.success('Movie added successfully!')
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to add movie')
    }
  }
)

// ─── Initial State ───────────────────────────────────────────
const initialState = {
  movies: [],
  currentMovie: null,
  searchResults: [],
  trendingMovies: [],
  totalPages: 0,
  currentPage: 0,
  isLoading: false,
  isSearching: false,
  error: null,
  selectedGenre: 'All',
}

// ─── Slice ───────────────────────────────────────────────────
const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSelectedGenre: (state, action) => {
      state.selectedGenre = action.payload
    },
    clearCurrentMovie: (state) => {
      state.currentMovie = null
    },
    clearSearchResults: (state) => {
      state.searchResults = []
    },
    setTrendingMovies: (state, action) => {
      state.trendingMovies = action.payload
    },
  },
  extraReducers: (builder) => {
    // ── Fetch All ──
    builder.addCase(fetchMovies.pending, (state) => {
      state.isLoading = true
      state.error = null
    })
    builder.addCase(fetchMovies.fulfilled, (state, action) => {
      state.isLoading = false
      state.movies = action.payload.content || action.payload
      state.totalPages = action.payload.totalPages || 0
      state.currentPage = action.payload.number || 0
    })
    builder.addCase(fetchMovies.rejected, (state, action) => {
      state.isLoading = false
      state.error = action.payload
    })

    // ── Fetch By ID ──
    builder.addCase(fetchMovieById.pending, (state) => {
      state.isLoading = true
      state.error = null
    })
    builder.addCase(fetchMovieById.fulfilled, (state, action) => {
      state.isLoading = false
      state.currentMovie = action.payload
    })
    builder.addCase(fetchMovieById.rejected, (state, action) => {
      state.isLoading = false
      state.error = action.payload
    })

    // ── Search ──
    builder.addCase(searchMovies.pending, (state) => {
      state.isSearching = true
    })
    builder.addCase(searchMovies.fulfilled, (state, action) => {
      state.isSearching = false
      state.searchResults = action.payload
    })
    builder.addCase(searchMovies.rejected, (state) => {
      state.isSearching = false
    })

    // ── Add Movie ──
    builder.addCase(addMovie.fulfilled, (state, action) => {
      state.movies.unshift(action.payload)
    })
  },
})

export const { setSelectedGenre, clearCurrentMovie, clearSearchResults, setTrendingMovies } = movieSlice.actions
export default movieSlice.reducer
