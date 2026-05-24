import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { FiEdit2, FiStar, FiMessageSquare, FiHeart, FiBookmark, FiCalendar, FiUser, FiMail, FiCamera } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import { fetchUserReviews, deleteReview } from '../redux/slices/reviewSlice'
import ReviewCard from '../components/reviews/ReviewCard'
import Modal from '../components/common/Modal'
import EmptyState from '../components/common/EmptyState'
import { SkeletonReview } from '../components/common/SkeletonCard'
import { getInitials, getAvatarColor, formatDate, formatCount } from '../utils/helpers'
import { MOCK_MOVIES } from '../utils/constants'
import toast from 'react-hot-toast'

const UserProfilePage = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { userReviews, isLoading } = useSelector((state) => state.reviews)
  const [showEditModal, setShowEditModal] = useState(false)
  const [activeTab, setActiveTab] = useState('reviews')
  const [editName, setEditName] = useState(user?.name || '')

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserReviews(user.id))
    }
  }, [dispatch, user])

  const avatarColor = getAvatarColor(user?.name || '')
  const initials = getInitials(user?.name || '')

  const stats = [
    { label: 'Reviews', value: userReviews.length, icon: <FiMessageSquare className="text-primary-400" /> },
    { label: 'Avg Rating', value: userReviews.length > 0 ? (userReviews.reduce((a, r) => a + (r.rating || 0), 0) / userReviews.length).toFixed(1) : '—', icon: <FaStar className="text-yellow-400" /> },
    { label: 'Favorites', value: MOCK_MOVIES.slice(0, 3).length, icon: <FiHeart className="text-red-400" /> },
    { label: 'Watchlist', value: MOCK_MOVIES.slice(0, 5).length, icon: <FiBookmark className="text-blue-400" /> },
  ]

  const tabs = [
    { id: 'reviews', label: 'My Reviews', count: userReviews.length },
    { id: 'favorites', label: 'Favorites', count: 3 },
    { id: 'watchlist', label: 'Watchlist', count: 5 },
  ]

  return (
    <div className="page-wrapper pb-20">
      {/* Profile Header */}
      <motion.div
        className="glass rounded-3xl p-6 md:p-8 mb-8 border border-white/10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar */}
          <div className="relative">
            <motion.div
              className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br ${avatarColor} flex items-center justify-center text-white text-3xl font-bold shadow-glow`}
              whileHover={{ scale: 1.05 }}
            >
              {initials}
            </motion.div>
            <button
              onClick={() => setShowEditModal(true)}
              className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary-500 rounded-lg flex items-center justify-center text-white shadow-lg hover:bg-primary-600 transition-colors"
              id="change-avatar-btn"
            >
              <FiCamera className="text-xs" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="font-display font-bold text-2xl md:text-3xl text-white mb-1">{user?.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-1.5">
                    <FiMail className="text-xs" />
                    {user?.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiCalendar className="text-xs" />
                    Joined 2024
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowEditModal(true)}
                className="btn-ghost text-sm py-2 px-4 flex items-center gap-2 hidden md:flex"
                id="edit-profile-btn"
              >
                <FiEdit2 className="text-sm" />
                Edit Profile
              </button>
            </div>

            <p className="text-white/40 text-sm mt-3 max-w-lg">
              Passionate cinephile. Lover of psychological thrillers, sci-fi, and world cinema.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center justify-center mb-1">{stat.icon}</div>
              <div className="font-display font-bold text-xl text-white">{stat.value}</div>
              <div className="text-white/40 text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-white/5 pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'text-primary-400 border-b-2 border-primary-500'
                : 'text-white/40 hover:text-white'
            }`}
            id={`profile-tab-${tab.id}`}
          >
            {tab.label}
            <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
              activeTab === tab.id ? 'bg-primary-500/20 text-primary-400' : 'bg-white/5 text-white/30'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'reviews' && (
          <motion.div
            key="reviews"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {isLoading ? (
              <div className="space-y-4">
                {[1,2,3].map(i => <SkeletonReview key={i} />)}
              </div>
            ) : userReviews.length === 0 ? (
              <EmptyState
                icon="✍️"
                title="No reviews yet"
                description="Start reviewing movies to build your cinematic portfolio."
              />
            ) : (
              <div className="space-y-4">
                {userReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    onDelete={(id) => dispatch(deleteReview(id))}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'favorites' && (
          <motion.div
            key="favorites"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
          >
            {MOCK_MOVIES.slice(0, 3).map((movie, i) => (
              <motion.div
                key={movie.id}
                className="glass rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <img src={movie.posterUrl} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
                <div className="p-3">
                  <p className="text-white text-sm font-semibold truncate">{movie.title}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <FaStar className="text-yellow-400 text-xs" />
                    <span className="text-white/50 text-xs">{movie.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'watchlist' && (
          <motion.div
            key="watchlist"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
          >
            {MOCK_MOVIES.slice(2, 7).map((movie, i) => (
              <motion.div
                key={movie.id}
                className="glass rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="relative">
                  <img src={movie.posterUrl} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
                  <div className="absolute top-2 right-2">
                    <FiBookmark className="text-white text-sm" />
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-white text-sm font-semibold truncate">{movie.title}</p>
                  <p className="text-white/40 text-xs">{movie.year}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Profile"
        size="sm"
      >
        <div className="space-y-4">
          <div>
            <label className="text-white/60 text-sm mb-2 block">Display Name</label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="input-field"
              id="edit-name-input"
            />
          </div>
          <div>
            <label className="text-white/60 text-sm mb-2 block">Email</label>
            <input
              type="email"
              defaultValue={user?.email}
              disabled
              className="input-field opacity-50 cursor-not-allowed"
              id="edit-email-input"
            />
          </div>
          <div>
            <label className="text-white/60 text-sm mb-2 block">Bio</label>
            <textarea
              rows={3}
              placeholder="Tell the world about your movie taste..."
              className="input-field resize-none"
              id="edit-bio-input"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowEditModal(false)} className="btn-ghost flex-1" id="cancel-edit-btn">Cancel</button>
            <button
              onClick={() => {
                toast.success('Profile updated!')
                setShowEditModal(false)
              }}
              className="btn-primary flex-1"
              id="save-profile-btn"
            >
              Save Changes
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default UserProfilePage
