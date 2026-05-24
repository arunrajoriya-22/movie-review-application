import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import reviewService from '../../services/reviewService'
import toast from 'react-hot-toast'

// ─── Async Thunks ────────────────────────────────────────────
export const fetchReviewsByMovie = createAsyncThunk(
  'reviews/fetchByMovie',
  async (movieId, { rejectWithValue }) => {
    try {
      return await reviewService.getReviewsByMovie(movieId)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch reviews')
    }
  }
)

export const fetchUserReviews = createAsyncThunk(
  'reviews/fetchByUser',
  async (userId, { rejectWithValue }) => {
    try {
      return await reviewService.getReviewsByUser(userId)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch your reviews')
    }
  }
)

export const createReview = createAsyncThunk(
  'reviews/create',
  async (reviewData, { rejectWithValue }) => {
    try {
      const data = await reviewService.createReview(reviewData)
      toast.success('Review posted! 🎬')
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to post review')
    }
  }
)

export const updateReview = createAsyncThunk(
  'reviews/update',
  async ({ id, reviewData }, { rejectWithValue }) => {
    try {
      const data = await reviewService.updateReview(id, reviewData)
      toast.success('Review updated!')
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update review')
    }
  }
)

export const deleteReview = createAsyncThunk(
  'reviews/delete',
  async (id, { rejectWithValue }) => {
    try {
      await reviewService.deleteReview(id)
      toast.success('Review deleted')
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete review')
    }
  }
)

export const likeReview = createAsyncThunk(
  'reviews/like',
  async (id, { rejectWithValue }) => {
    try {
      return await reviewService.likeReview(id)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to like review')
    }
  }
)

// ─── Initial State ───────────────────────────────────────────
const initialState = {
  movieReviews: [],
  userReviews: [],
  isLoading: false,
  isSubmitting: false,
  error: null,
}

// ─── Slice ───────────────────────────────────────────────────
const reviewSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    clearMovieReviews: (state) => {
      state.movieReviews = []
    },
  },
  extraReducers: (builder) => {
    // ── Fetch By Movie ──
    builder.addCase(fetchReviewsByMovie.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(fetchReviewsByMovie.fulfilled, (state, action) => {
      state.isLoading = false
      state.movieReviews = action.payload
    })
    builder.addCase(fetchReviewsByMovie.rejected, (state, action) => {
      state.isLoading = false
      state.error = action.payload
    })

    // ── Fetch By User ──
    builder.addCase(fetchUserReviews.fulfilled, (state, action) => {
      state.userReviews = action.payload
    })

    // ── Create ──
    builder.addCase(createReview.pending, (state) => {
      state.isSubmitting = true
    })
    builder.addCase(createReview.fulfilled, (state, action) => {
      state.isSubmitting = false
      state.movieReviews.unshift(action.payload)
      state.userReviews.unshift(action.payload)
    })
    builder.addCase(createReview.rejected, (state, action) => {
      state.isSubmitting = false
      state.error = action.payload
      toast.error(action.payload)
    })

    // ── Update ──
    builder.addCase(updateReview.fulfilled, (state, action) => {
      const updatedReview = action.payload
      const updateInList = (list) => {
        const idx = list.findIndex((r) => r.id === updatedReview.id)
        if (idx !== -1) list[idx] = updatedReview
      }
      updateInList(state.movieReviews)
      updateInList(state.userReviews)
    })

    // ── Delete ──
    builder.addCase(deleteReview.fulfilled, (state, action) => {
      const id = action.payload
      state.movieReviews = state.movieReviews.filter((r) => r.id !== id)
      state.userReviews = state.userReviews.filter((r) => r.id !== id)
    })

    // ── Like ──
    builder.addCase(likeReview.fulfilled, (state, action) => {
      const updated = action.payload
      const idx = state.movieReviews.findIndex((r) => r.id === updated.id)
      if (idx !== -1) state.movieReviews[idx] = updated
    })
  },
})

export const { clearMovieReviews } = reviewSlice.actions
export default reviewSlice.reducer
