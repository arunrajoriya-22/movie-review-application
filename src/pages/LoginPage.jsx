import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiMail, FiLock, FiEye, FiEyeOff, FiFilm } from 'react-icons/fi'
import useAuth from '../hooks/useAuth'

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const { login, isLoading, error } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    await login(data)
  }

  return (
    <div className="w-full max-w-md">
      {/* Card */}
      <motion.div
        className="glass rounded-3xl p-8 md:p-10 border border-white/10 shadow-card"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            className="w-14 h-14 mx-auto rounded-2xl bg-primary-500 flex items-center justify-center mb-4"
            whileHover={{ rotate: 5, scale: 1.05 }}
          >
            <FiFilm className="text-white text-2xl" />
          </motion.div>
          <h1 className="font-display font-bold text-2xl text-white mb-1">Welcome back</h1>
          <p className="text-white/50 text-sm">Sign in to your CineVerse account</p>
        </div>

        {/* Error banner */}
        {error && (
          <motion.div
            className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-5 text-red-400 text-sm text-center"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                id="login-email-input"
                autoComplete="email"
              />
            </div>
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-white/60 text-sm">Password</label>
              <a href="#" className="text-primary-400 text-xs hover:text-primary-300 transition-colors" id="forgot-password-link">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Min 6 characters' },
                })}
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="input-field pl-11 pr-12"
                id="login-password-input"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                id="toggle-password-btn"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            id="login-submit-btn"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'Sign In'
            )}
          </motion.button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/30 text-xs">or continue with</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Demo login hint */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 mb-5 text-center">
          <p className="text-blue-400 text-xs">
            <strong>Demo:</strong> Use any email + password (min 6 chars)
          </p>
        </div>

        {/* Sign up link */}
        <p className="text-center text-white/50 text-sm">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-400 hover:text-primary-300 font-semibold transition-colors" id="goto-signup-link">
            Create one free
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

export default LoginPage
