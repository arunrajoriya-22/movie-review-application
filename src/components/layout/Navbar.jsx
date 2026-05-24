import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFilm, FiSearch, FiBell, FiUser, FiLogOut, FiSettings, FiHome, FiChevronDown } from 'react-icons/fi'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../redux/slices/authSlice'
import { getInitials, getAvatarColor } from '../../utils/helpers'

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isAuthenticated } = useSelector((state) => state.auth)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchQuery)}`)
      setShowSearch(false)
      setSearchQuery('')
    }
  }

  const navLinks = [
    { path: '/home', label: 'Home', icon: <FiHome /> },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <motion.nav
        className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'shadow-lg shadow-black/20' : ''
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to={isAuthenticated ? '/home' : '/'} className="flex items-center gap-2 group">
              <motion.div
                className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <FiFilm className="text-white text-sm" />
              </motion.div>
              <span className="font-display font-bold text-white text-xl group-hover:text-primary-400 transition-colors">
                Cine<span className="gradient-text">Verse</span>
              </span>
            </Link>

            {/* Nav links */}
            {isAuthenticated && (
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-primary-500/20 text-primary-400'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            {/* Right section */}
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  {/* Search */}
                  <motion.button
                    onClick={() => setShowSearch(!showSearch)}
                    className="w-9 h-9 flex items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    id="navbar-search-btn"
                  >
                    <FiSearch className="text-lg" />
                  </motion.button>

                  {/* Notifications */}
                  <motion.button
                    className="w-9 h-9 relative flex items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    id="navbar-notif-btn"
                  >
                    <FiBell className="text-lg" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full" />
                  </motion.button>

                  {/* Profile Dropdown */}
                  <div ref={dropdownRef} className="relative">
                    <motion.button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-white/5 transition-all"
                      whileHover={{ scale: 1.02 }}
                      id="navbar-profile-btn"
                    >
                      <div
                        className={`w-7 h-7 rounded-full bg-gradient-to-br ${getAvatarColor(user?.name)} flex items-center justify-center text-white text-xs font-bold`}
                      >
                        {getInitials(user?.name || 'User')}
                      </div>
                      <span className="hidden md:block text-white/80 text-sm font-medium">
                        {user?.name?.split(' ')[0] || 'User'}
                      </span>
                      <FiChevronDown
                        className={`text-white/40 text-sm transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                      />
                    </motion.button>

                    <AnimatePresence>
                      {showDropdown && (
                        <motion.div
                          className="absolute right-0 top-full mt-2 w-52 glass rounded-2xl overflow-hidden shadow-card border border-white/10"
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="p-3 border-b border-white/5">
                            <p className="text-white font-semibold text-sm">{user?.name}</p>
                            <p className="text-white/40 text-xs truncate">{user?.email}</p>
                          </div>
                          <div className="p-1.5">
                            <Link
                              to="/profile"
                              onClick={() => setShowDropdown(false)}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm"
                              id="dropdown-profile-link"
                            >
                              <FiUser />
                              My Profile
                            </Link>
                            <Link
                              to="/profile"
                              onClick={() => setShowDropdown(false)}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm"
                              id="dropdown-settings-link"
                            >
                              <FiSettings />
                              Settings
                            </Link>
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary-400 hover:bg-primary-500/10 transition-all text-sm"
                              id="dropdown-logout-btn"
                            >
                              <FiLogOut />
                              Sign Out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="btn-ghost text-sm py-2 px-4"
                    id="nav-login-btn"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="btn-primary text-sm py-2 px-4"
                    id="nav-signup-btn"
                  >
                    Join Free
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search overlay */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              className="border-t border-white/5 px-4 md:px-8 py-3"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search movies, genres, directors..."
                  className="input-field flex-1 text-sm"
                  id="navbar-search-input"
                />
                <button type="submit" className="btn-primary py-2 px-4 text-sm" id="navbar-search-submit">
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}

export default Navbar
