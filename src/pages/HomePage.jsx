import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiFilter, FiFilm, FiStar, FiMessageSquare, FiX } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import MovieCard from '../components/movies/MovieCard'
import { SkeletonGrid } from '../components/common/SkeletonCard'
import EmptyState from '../components/common/EmptyState'
import AnimatedCounter from '../components/common/AnimatedCounter'
import { fetchMovies } from '../redux/slices/movieSlice'
import { GENRES, MOCK_MOVIES } from '../utils/constants'
import { formatCount } from '../utils/helpers'
import useDebounce from '../hooks/useDebounce'

const HomePage = () => {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const { movies, isLoading, selectedGenre } = useSelector((state) => state.movies)
  const { user } = useSelector((state) => state.auth)

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [genre, setGenre] = useState('All')
  const [sort, setSort] = useState('newest')
  const [displayMovies, setDisplayMovies] = useState(MOCK_MOVIES)

  const debouncedSearch = useDebounce(searchQuery, 400)

  // Try to fetch from backend, fallback to mock data
  useEffect(() => {
    dispatch(fetchMovies({ page: 0, size: 20 }))
  }, [dispatch])

  // Apply local filter/search to mock data (in case backend is offline)
  useEffect(() => {
    const source = movies.length > 0 ? movies : MOCK_MOVIES
    let filtered = [...source]

    if (debouncedSearch) {
      filtered = filtered.filter((m) =>
        m.title?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        m.genre?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        m.director?.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
    }

    if (genre !== 'All') {
      filtered = filtered.filter((m) => m.genre === genre)
    }

    if (sort === 'highest') filtered.sort((a, b) => b.rating - a.rating)
    else if (sort === 'lowest') filtered.sort((a, b) => a.rating - b.rating)
    else if (sort === 'popular') filtered.sort((a, b) => b.reviewCount - a.reviewCount)

    setDisplayMovies(filtered)
  }, [debouncedSearch, genre, sort, movies])

  const stats = [
    { icon: <FiFilm className="text-primary-400" />, value: MOCK_MOVIES.length, label: 'Movies', suffix: '+' },
    { icon: <FaStar className="text-yellow-400" />, value: 48500, label: 'Ratings', suffix: '+' },
    { icon: <FiMessageSquare className="text-blue-400" />, value: 125000, label: 'Reviews', suffix: '+' },
  ]

  return (
    <div className="page-wrapper pb-20">
      {/* ── Welcome Header ─── */}
      <motion.div
        className="mb-8 pt-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display font-bold text-3xl md:text-4xl text-white mb-1">
          Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Cinephile'}</span> 👋
        </h1>
        <p className="text-white/50">Discover and review your favorite films</p>
      </motion.div>

      {/* ── Stats Strip ─── */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="glass rounded-2xl p-4 flex items-center gap-3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="text-xl">{s.icon}</div>
            <div>
              <div className="font-display font-bold text-white text-lg leading-none">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </div>
              <p className="text-white/40 text-xs">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Search & Filters ─── */}
      <motion.div
        className="mb-8 space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Search bar */}
        <div className="relative max-w-xl">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search movies, directors, genres..."
            className="input-field pl-12 pr-12"
            id="home-search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
              id="clear-search-btn"
            >
              <FiX />
            </button>
          )}
        </div>

        {/* Genre chips */}
        <div className="flex gap-2 flex-wrap">
          {GENRES.map((g) => (
            <motion.button
              key={g}
              onClick={() => setGenre(g)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                genre === g
                  ? 'bg-primary-500 text-white shadow-glow-sm'
                  : 'glass text-white/50 hover:text-white hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id={`genre-filter-${g.toLowerCase()}`}
            >
              {g}
            </motion.button>
          ))}
        </div>

        {/* Sort + results count */}
        <div className="flex items-center justify-between">
          <span className="text-white/40 text-sm">
            {displayMovies.length} {displayMovies.length === 1 ? 'movie' : 'movies'} found
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="glass text-white text-sm px-3 py-2 rounded-xl outline-none border border-white/10 bg-transparent cursor-pointer"
            id="sort-select"
          >
            <option value="newest" className="bg-dark-50">Newest First</option>
            <option value="highest" className="bg-dark-50">Highest Rating</option>
            <option value="popular" className="bg-dark-50">Most Popular</option>
            <option value="lowest" className="bg-dark-50">Lowest Rating</option>
          </select>
        </div>
      </motion.div>

      {/* ── Movie Grid ─── */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <SkeletonGrid count={8} />
        ) : displayMovies.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No movies found"
            description="Try a different search term or clear the filters."
            action={
              <button
                onClick={() => { setSearchQuery(''); setGenre('All') }}
                className="btn-ghost text-sm"
                id="clear-filters-btn"
              >
                Clear Filters
              </button>
            }
          />
        ) : (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {displayMovies.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default HomePage
