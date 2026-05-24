import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiStar, FiMessageSquare, FiBookmark } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import Badge from '../common/Badge'
import { truncate, formatCount } from '../../utils/helpers'

const MovieCard = ({ movie, index = 0 }) => {
  const {
    id,
    title,
    genre,
    year,
    rating = 0,
    reviewCount = 0,
    posterUrl,
    director,
    description,
  } = movie

  // Fallback poster if image fails
  const fallbackPoster = `https://via.placeholder.com/300x450/0d0d1a/f43f5e?text=${encodeURIComponent(title || 'Movie')}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
    >
      <Link to={`/movies/${id}`} className="block" id={`movie-card-${id}`}>
        <div className="movie-card group">
          {/* Poster */}
          <div className="relative overflow-hidden aspect-[2/3]">
            <img
              src={posterUrl || fallbackPoster}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => { e.target.src = fallbackPoster }}
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Hover actions */}
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white/80 text-xs line-clamp-2">{description}</p>
            </div>

            {/* Rating badge */}
            <div className="absolute top-2 right-2">
              <div className="flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg">
                <FaStar className="text-yellow-400 text-xs" />
                <span className="text-white text-xs font-bold">{rating.toFixed(1)}</span>
              </div>
            </div>

            {/* Bookmark */}
            <button
              className="absolute top-2 left-2 w-8 h-8 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg text-white/60 hover:text-primary-400 transition-colors opacity-0 group-hover:opacity-100"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
              }}
              id={`bookmark-${id}`}
            >
              <FiBookmark className="text-sm" />
            </button>
          </div>

          {/* Info */}
          <div className="p-3">
            <h3 className="text-white font-semibold text-sm truncate mb-1">{title}</h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/40 text-xs">{year} • {director}</span>
            </div>
            <div className="flex items-center justify-between">
              <Badge variant="primary" className="text-xs">{genre}</Badge>
              <div className="flex items-center gap-1 text-white/40 text-xs">
                <FiMessageSquare className="text-xs" />
                {formatCount(reviewCount)}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default MovieCard
