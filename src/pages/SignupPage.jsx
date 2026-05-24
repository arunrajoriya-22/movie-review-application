import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiFilm, FiCheck } from 'react-icons/fi'
import useAuth from '../hooks/useAuth'

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const { register: registerUser, isLoading, error } = useAuth()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const password = watch('password', '')

  const onSubmit = async (data) => {
    await registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    })
  }

  const perks = [
    'Unlimited movie reviews',
    'Personalized recommendations',
    'Watchlist & favorites',
    'Community features',
  ]

  return (
    <div className="w-full max-w-lg">
      <motion.div
        className="glass rounded-3xl p-8 md:p-10 border border-white/10 shadow-card"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mb-4"
            whileHover={{ rotate: 5, scale: 1.05 }}
          >
            <FiFilm className="text-white text-2xl" />
          </motion.div>
          <h1 className="font-display font-bold text-2xl text-white mb-1">Join CineVerse</h1>
          <p className="text-white/50 text-sm">Create your free account in seconds</p>
        </div>

        {/* Perks list */}
        <div className="grid grid-cols-2 gap-2 mb-7">
          {perks.map((perk) => (
            <div key={perk} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                <FiCheck className="text-primary-400 text-xs" />
              </div>
              <span className="text-white/50 text-xs">{perk}</span>
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <motion.div
            className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-5 text-red-400 text-sm text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="text-white/60 text-sm mb-2 block">Full Name</label>
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                {...register('name', {
                  required: 'Name is required',
                  minLength: { value: 2, message: 'Min 2 characters' },
                })}
                type="text"
                placeholder="John Doe"
                className="input-field pl-11"
                id="signup-name-input"
                autoComplete="name"
              />
            </div>
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="text-white/60 text-sm mb-2 block">Email</label>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                })}
                type="email"
                placeholder="you@example.com"
                className="input-field pl-11"
                id="signup-email-input"
                autoComplete="email"
              />
            </div>
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="text-white/60 text-sm mb-2 block">Password</label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Min 8 characters' },
                })}
                type={showPassword ? 'text' : 'password'}
                placeholder="Min 8 characters"
                className="input-field pl-11 pr-12"
                id="signup-password-input"
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                id="signup-toggle-password-btn"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-white/60 text-sm mb-2 block">Confirm Password</label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (val) => val === password || 'Passwords do not match',
                })}
                type={showPassword ? 'text' : 'password'}
                placeholder="Repeat password"
                className="input-field pl-11"
                id="signup-confirm-password-input"
                autoComplete="new-password"
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Terms */}
          <p className="text-white/30 text-xs text-center pt-1">
            By creating an account, you agree to our{' '}
            <a href="#" className="text-primary-400 hover:underline">Terms</a> &{' '}
            <a href="#" className="text-primary-400 hover:underline">Privacy Policy</a>
          </p>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            id="signup-submit-btn"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'Create Account'
            )}
          </motion.button>
        </form>

        {/* Login link */}
        <p className="text-center text-white/50 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-semibold transition-colors" id="goto-login-link">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

export default SignupPage
