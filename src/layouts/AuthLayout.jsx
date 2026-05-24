import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiFilm } from 'react-icons/fi'

const AuthLayout = () => {
  return (
    <div className="min-h-screen hero-bg flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2 w-fit">
          <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center">
            <FiFilm className="text-white text-sm" />
          </div>
          <span className="font-display font-bold text-white text-xl">CineVerse</span>
        </Link>
      </div>

      {/* Decorative orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="flex-1 flex items-center justify-center px-4 py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Outlet />
      </motion.div>
    </div>
  )
}

export default AuthLayout
