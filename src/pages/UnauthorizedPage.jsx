import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiLock, FiArrowLeft } from 'react-icons/fi'

const UnauthorizedPage = () => (
  <div className="min-h-screen hero-bg flex flex-col items-center justify-center px-4 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-3xl p-10 max-w-md border border-white/10"
    >
      <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-primary-500/20 flex items-center justify-center">
        <FiLock className="text-primary-400 text-2xl" />
      </div>
      <h1 className="font-display font-bold text-2xl text-white mb-3">Access Denied</h1>
      <p className="text-white/50 mb-7">
        You don't have permission to view this page. Please sign in or contact an administrator.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/login" className="btn-primary flex-1 flex items-center justify-center gap-2" id="unauth-login-btn">
          Sign In
        </Link>
        <Link to="/" className="btn-ghost flex-1 flex items-center justify-center gap-2" id="unauth-home-btn">
          <FiArrowLeft />
          Home
        </Link>
      </div>
    </motion.div>
  </div>
)

export default UnauthorizedPage
