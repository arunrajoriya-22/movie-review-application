import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { FiSend } from 'react-icons/fi'
import StarRating from '../common/StarRating'
import { createReview, updateReview } from '../../redux/slices/reviewSlice'

const ReviewForm = ({ movieId, existingReview = null, onSuccess }) => {
  const [rating, setRating] = useState(existingReview?.rating || 0)
  const [ratingError, setRatingError] = useState(false)
  const dispatch = useDispatch()
  const { isSubmitting } = useSelector((state) => state.reviews)

  const isEditing = !!existingReview

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      body: existingReview?.body || existingReview?.content || '',
    },
  })

  const onSubmit = async (data) => {
    if (rating === 0) {
      setRatingError(true)
      return
    }
    setRatingError(false)

    const reviewData = { movieId, rating, body: data.body }

    let result
    if (isEditing) {
      result = await dispatch(updateReview({ id: existingReview.id, reviewData }))
    } else {
      result = await dispatch(createReview(reviewData))
    }

    if (createReview.fulfilled.match(result) || updateReview.fulfilled.match(result)) {
      reset()
      setRating(0)
      onSuccess && onSuccess()
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="glass rounded-2xl p-5 border border-white/10"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-white font-semibold mb-4">
        {isEditing ? 'Edit Your Review' : 'Write a Review'}
      </h3>

      {/* Star rating */}
      <div className="mb-4">
        <label className="text-white/60 text-sm mb-2 block">Your Rating</label>
        <StarRating
          rating={rating}
          interactive
          size="lg"
          onRatingChange={(val) => {
            setRating(val)
            setRatingError(false)
          }}
        />
        {ratingError && (
          <p className="text-red-400 text-xs mt-1">Please select a rating</p>
        )}
      </div>

      {/* Review text */}
      <div className="mb-4">
        <label className="text-white/60 text-sm mb-2 block">Your Review</label>
        <textarea
          {...register('body', {
            required: 'Review text is required',
            minLength: { value: 20, message: 'Review must be at least 20 characters' },
          })}
          rows={4}
          placeholder="Share your thoughts about this movie..."
          className="input-field resize-none"
          id="review-body-input"
        />
        {errors.body && (
          <p className="text-red-400 text-xs mt-1">{errors.body.message}</p>
        )}
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full flex items-center justify-center gap-2"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        id="submit-review-btn"
      >
        {isSubmitting ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <FiSend />
            {isEditing ? 'Update Review' : 'Post Review'}
          </>
        )}
      </motion.button>
    </motion.form>
  )
}

export default ReviewForm
