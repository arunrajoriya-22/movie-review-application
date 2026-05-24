import React from 'react'
import { motion } from 'framer-motion'
import { FiEdit2, FiTrash2, FiThumbsUp, FiClock } from 'react-icons/fi'
import { useSelector } from 'react-redux'
import StarRating from '../common/StarRating'
import { getInitials, getAvatarColor, timeAgo, formatCount } from '../../utils/helpers'

const ReviewCard = ({ review, onEdit, onDelete, onLike }) => {
  const { user } = useSelector((state) => state.auth)
  const isOwner = user?.id === review?.userId || user?.id === review?.user?.id

  const authorName = review?.userName || review?.user?.name || 'Anonymous'
  const authorInitials = getInitials(authorName)
  const avatarColor = getAvatarColor(authorName)

  return (
    <motion.div
      className="review-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      layout
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColor} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
          >
            {authorInitials}
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{authorName}</p>
            <div className="flex items-center gap-2">
              <StarRating rating={review.rating} size="sm" showValue />
              <div className="flex items-center gap-1 text-white/30 text-xs">
                <FiClock className="text-xs" />
                {timeAgo(review.createdAt || review.date)}
              </div>
            </div>
          </div>
        </div>

        {/* Actions for owner */}
        {isOwner && (
          <div className="flex items-center gap-1">
            {onEdit && (
              <button
                onClick={() => onEdit(review)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-white/30 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                id={`edit-review-${review.id}`}
              >
                <FiEdit2 className="text-xs" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(review.id)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all"
                id={`delete-review-${review.id}`}
              >
                <FiTrash2 className="text-xs" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Review body */}
      <p className="text-white/70 text-sm leading-relaxed">{review.body || review.content}</p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
        <button
          onClick={() => onLike && onLike(review.id)}
          className="flex items-center gap-1.5 text-white/30 hover:text-primary-400 transition-colors text-xs"
          id={`like-review-${review.id}`}
        >
          <FiThumbsUp className="text-sm" />
          <span>{formatCount(review.likes || review.likeCount || 0)} helpful</span>
        </button>

        {review.movieTitle && (
          <span className="badge-primary text-xs">{review.movieTitle}</span>
        )}
      </div>
    </motion.div>
  )
}

export default ReviewCard
