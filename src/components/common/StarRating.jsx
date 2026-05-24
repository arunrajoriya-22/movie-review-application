import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'

const StarRating = ({
  rating = 0,
  maxStars = 5,
  interactive = false,
  onRatingChange,
  size = 'md',
  showValue = false,
}) => {
  const [hovered, setHovered] = useState(0)

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  }

  const displayRating = interactive ? (hovered || rating) : rating

  const renderStar = (index) => {
    const filled = index <= displayRating
    const halfFilled = !filled && index - 0.5 <= displayRating

    const StarIcon = filled ? FaStar : halfFilled ? FaStarHalfAlt : FiStar
    const color = filled || halfFilled ? 'text-yellow-400' : 'text-white/20'

    return (
      <motion.button
        key={index}
        type="button"
        disabled={!interactive}
        onClick={() => interactive && onRatingChange && onRatingChange(index)}
        onMouseEnter={() => interactive && setHovered(index)}
        onMouseLeave={() => interactive && setHovered(0)}
        className={`star ${sizeClasses[size]} ${color} ${
          interactive ? 'cursor-pointer' : 'cursor-default'
        } transition-colors duration-150`}
        whileHover={interactive ? { scale: 1.3 } : {}}
        whileTap={interactive ? { scale: 0.9 } : {}}
      >
        <StarIcon />
      </motion.button>
    )
  }

  return (
    <div className="star-rating flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxStars }, (_, i) => renderStar(i + 1))}
      </div>
      {showValue && (
        <span className="text-yellow-400 font-semibold text-sm ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}

export default StarRating
