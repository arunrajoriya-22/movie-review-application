import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { FiStar, FiArrowLeft, FiCalendar, FiUser, FiPlay, FiBookmark, FiShare2 } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import { fetchMovieById } from '../redux/slices/movieSlice'
import { fetchReviewsByMovie, deleteReview, likeReview } from '../redux/slices/reviewSlice'
import ReviewCard from '../components/reviews/ReviewCard'
import ReviewForm from '../components/reviews/ReviewForm'
import Modal from '../components/common/Modal'
import StarRating from '../components/common/StarRating'
import Badge from '../components/common/Badge'
import { SkeletonReview } from '../components/common/SkeletonCard'
import EmptyState from '../components/common/EmptyState'
import { MOCK_MOVIES } from '../utils/constants'
import { formatCount } from '../utils/helpers'
import toast from 'react-hot-toast'

const MovieDetailsPage = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { currentMovie, isLoading: movieLoading } = useSelector((state) => state.movies)
  const { movieReviews, isLoading: reviewsLoading } = useSelector((state) => state.reviews)
  const { isAuthenticated } = useSelector((state) => state.auth)

  const [showReviewForm, setShowReviewForm] = useState(false)
  const [editingReview, setEditingReview] = useState(null)
  const [showTrailerModal, setShowTrailerModal] = useState(false)
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)
  const [imgError, setImgError] = useState(false)

  // Use mock data as fallback
  const mockMovie = MOCK_MOVIES.find((m) => m.id === parseInt(id))
  const movie = currentMovie || mockMovie

  useEffect(() => {
    dispatch(fetchMovieById(id))
    dispatch(fetchReviewsByMovie(id))
  }, [id, dispatch])

  const handleDelete = async (reviewId) => {
    await dispatch(deleteReview(reviewId))
    setDeleteConfirmId(null)
  }

  const handleLike = (reviewId) => {
    dispatch(likeReview(reviewId))
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied to clipboard!')
  }

  if (!movie && movieLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="page-wrapper">
        <EmptyState
          icon="🎬"
          title="Movie not found"
          description="This movie doesn't exist or was removed."
          action={
            <button onClick={() => navigate('/home')} className="btn-primary">
              Back to Home
            </button>
          }
        />
      </div>
    )
  }

  const bannerUrl = movie.bannerUrl || movie.posterUrl
  const averageRating = movieReviews.length > 0
    ? movieReviews.reduce((acc, r) => acc + (r.rating || 0), 0) / movieReviews.length
    : movie.rating || 0

  return (
    <div className="min-h-screen pb-20">
      {/* ── Cinematic Banner ─── */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {/* Background Image */}
        <motion.img
          src={imgError ? movie.posterUrl : bannerUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-[#080810]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080810]/80 via-transparent to-transparent" />

        {/* Back button */}
        <motion.button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-4 md:left-8 flex items-center gap-2 glass px-4 py-2 rounded-xl text-white/70 hover:text-white transition-colors"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          id="back-btn"
        >
          <FiArrowLeft />
          <span className="text-sm">Back</span>
        </motion.button>

        {/* Movie info overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-4 md:px-8 pb-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="primary">{movie.genre}</Badge>
              {movie.year && <Badge variant="gray">{movie.year}</Badge>}
            </div>
            <h1 className="font-display font-black text-3xl md:text-5xl text-white mb-2">
              {movie.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
              {movie.director && (
                <span className="flex items-center gap-1.5">
                  <FiUser className="text-xs" />
                  {movie.director}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <FaStar className="text-yellow-400 text-xs" />
                <span className="text-white font-semibold">{averageRating.toFixed(1)}</span>
                <span className="text-white/40">({formatCount(movie.reviewCount || movieReviews.length)} reviews)</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Content ─── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">

          {/* ── Left Column: Info ─── */}
          <div className="lg:col-span-1 space-y-4">
            {/* Poster */}
            <motion.div
              className="aspect-[2/3] rounded-2xl overflow-hidden shadow-card hidden lg:block"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <motion.button
                onClick={() => setShowTrailerModal(true)}
                className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="watch-trailer-btn"
              >
                <FiPlay className="text-sm" />
                Trailer
              </motion.button>
              <button
                className="glass px-4 py-3 rounded-xl text-white/60 hover:text-primary-400 transition-colors"
                id="bookmark-movie-btn"
              >
                <FiBookmark />
              </button>
              <button
                onClick={handleShare}
                className="glass px-4 py-3 rounded-xl text-white/60 hover:text-blue-400 transition-colors"
                id="share-movie-btn"
              >
                <FiShare2 />
              </button>
            </div>

            {/* Movie details */}
            <div className="glass rounded-2xl p-5 space-y-3">
              <h3 className="text-white font-semibold text-sm mb-2">Movie Info</h3>
              {[
                { label: 'Director', value: movie.director },
                { label: 'Genre', value: movie.genre },
                { label: 'Year', value: movie.year },
                { label: 'Rating', value: `${averageRating.toFixed(1)} / 5.0` },
              ].map((item) => item.value && (
                <div key={item.label} className="flex justify-between">
                  <span className="text-white/40 text-sm">{item.label}</span>
                  <span className="text-white text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Column: Description + Reviews ─── */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            {movie.description && (
              <motion.div
                className="glass rounded-2xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-white font-semibold mb-3">Synopsis</h2>
                <p className="text-white/60 leading-relaxed">{movie.description}</p>
              </motion.div>
            )}

            {/* Community Rating */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-semibold mb-4">Community Rating</h2>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="font-display font-black text-5xl gradient-text">
                    {averageRating.toFixed(1)}
                  </div>
                  <div className="text-white/40 text-xs mt-1">out of 5</div>
                </div>
                <div>
                  <StarRating rating={averageRating} size="lg" />
                  <p className="text-white/40 text-sm mt-1">
                    Based on {movieReviews.length || movie.reviewCount || 0} reviews
                  </p>
                </div>
              </div>
            </div>

            {/* Write a Review */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title text-xl">Reviews</h2>
                {!showReviewForm && (
                  <motion.button
                    onClick={() => setShowReviewForm(true)}
                    className="btn-primary text-sm py-2 px-4"
                    whileHover={{ scale: 1.02 }}
                    id="write-review-btn"
                  >
                    Write Review
                  </motion.button>
                )}
              </div>

              <AnimatePresence>
                {showReviewForm && (
                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <ReviewForm
                      movieId={parseInt(id)}
                      onSuccess={() => setShowReviewForm(false)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Reviews list */}
              {reviewsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => <SkeletonReview key={i} />)}
                </div>
              ) : movieReviews.length === 0 ? (
                <EmptyState
                  icon="📝"
                  title="No reviews yet"
                  description="Be the first to share your thoughts about this film!"
                  action={
                    <button onClick={() => setShowReviewForm(true)} className="btn-primary text-sm" id="first-review-btn">
                      Write First Review
                    </button>
                  }
                />
              ) : (
                <div className="space-y-4">
                  {movieReviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                      onEdit={(r) => { setEditingReview(r) }}
                      onDelete={(reviewId) => setDeleteConfirmId(reviewId)}
                      onLike={handleLike}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Edit Review Modal ─── */}
      <Modal
        isOpen={!!editingReview}
        onClose={() => setEditingReview(null)}
        title="Edit Your Review"
      >
        {editingReview && (
          <ReviewForm
            movieId={parseInt(id)}
            existingReview={editingReview}
            onSuccess={() => setEditingReview(null)}
          />
        )}
      </Modal>

      {/* ── Delete Confirm Modal ─── */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Review"
        size="sm"
      >
        <p className="text-white/70 mb-6">Are you sure you want to delete this review? This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteConfirmId(null)} className="btn-ghost flex-1" id="cancel-delete-btn">
            Cancel
          </button>
          <button
            onClick={() => handleDelete(deleteConfirmId)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
            id="confirm-delete-btn"
          >
            Delete
          </button>
        </div>
      </Modal>

      {/* ── Trailer Modal ─── */}
      <Modal
        isOpen={showTrailerModal}
        onClose={() => setShowTrailerModal(false)}
        title={`${movie.title} — Trailer`}
        size="xl"
      >
        <div className="aspect-video bg-black rounded-xl flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🎬</div>
            <p className="text-white/50">Trailer would play here</p>
            <p className="text-white/30 text-sm mt-1">Connect a trailer URL via your backend</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default MovieDetailsPage
