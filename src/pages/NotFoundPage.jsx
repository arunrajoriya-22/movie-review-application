import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft } from 'react-icons/fi'

const NotFoundPage = () => (
  <div className="min-h-screen hero-bg flex flex-col items-center justify-center px-4 text-center">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-8xl md:text-[10rem] font-display font-black gradient-text leading-none mb-4">404</div>
      <h1 className="text-white font-display font-bold text-2xl md:text-3xl mb-3">Scene Not Found</h1>
      <p className="text-white/50 max-w-sm mx-auto mb-8">
        Looks like this reel went missing from our vault. Let's get you back to the main feature.
      </p>
      <div className="flex items-center justify-center gap-4">
        <Link to="/" className="btn-primary flex items-center gap-2" id="404-home-btn">
          <FiArrowLeft />
          Back to Home
        </Link>
        <Link to="/home" className="btn-ghost" id="404-dashboard-btn">Dashboard</Link>
      </div>
    </motion.div>

    {/* Decorative */}
    <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary-500/5 blur-3xl pointer-events-none" />
    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
  </div>
)

export default NotFoundPage
