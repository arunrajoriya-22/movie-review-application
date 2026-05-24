import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiPlay, FiStar, FiUsers, FiFilm, FiArrowRight, FiChevronDown } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import AnimatedCounter from '../components/common/AnimatedCounter'
import { MOCK_MOVIES } from '../utils/constants'
import { truncate } from '../utils/helpers'

const LandingPage = () => {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const stats = [
    { value: 50000, suffix: '+', label: 'Movies Reviewed' },
    { value: 125000, suffix: '+', label: 'Active Users' },
    { value: 2800000, suffix: '+', label: 'Reviews Written' },
    { value: 99, suffix: '%', label: 'Satisfaction Rate' },
  ]

  const features = [
    { icon: '🎬', title: 'Cinematic Experience', desc: 'Immerse yourself in a beautifully designed interface that puts movies first.' },
    { icon: '⭐', title: 'Trusted Ratings', desc: 'Community-powered ratings you can actually trust from real movie lovers.' },
    { icon: '📝', title: 'Rich Reviews', desc: 'Write detailed reviews and discover insights from film critics worldwide.' },
    { icon: '🔍', title: 'Smart Discovery', desc: 'Find your next favorite film with intelligent genre and mood-based filtering.' },
  ]

  return (
    <div className="min-h-screen hero-bg">
      <Navbar />

      {/* ── Hero Section ─────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated background orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(244,63,94,0.12) 0%, transparent 70%)',
            y,
          }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Floating movie posters */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {MOCK_MOVIES.slice(0, 6).map((movie, i) => (
            <motion.div
              key={movie.id}
              className="absolute w-20 md:w-28 rounded-xl overflow-hidden shadow-2xl opacity-20"
              style={{
                left: `${10 + (i % 3) * 30}%`,
                top: `${15 + Math.floor(i / 3) * 50}%`,
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [-3 + i, 3 - i, -3 + i],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.3,
              }}
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-auto"
              />
            </motion.div>
          ))}
        </div>

        {/* Hero content */}
        <motion.div className="relative z-10 text-center px-4 max-w-4xl mx-auto" style={{ opacity }}>
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            <span className="text-white/70 text-sm">Now with 2M+ reviews</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-display text-5xl md:text-7xl font-black text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Your{' '}
            <span className="gradient-text">Cinematic</span>
            <br />
            Universe Awaits
          </motion.h1>

          <motion.p
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover, rate, and review the world's greatest films. Join millions of cinephiles and share your unique perspective.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/signup" className="btn-primary flex items-center gap-2 text-base" id="hero-signup-btn">
              <FiPlay className="text-sm" />
              Start for Free
            </Link>
            <Link to="/login" className="btn-ghost flex items-center gap-2 text-base" id="hero-login-btn">
              Sign In
              <FiArrowRight className="text-sm" />
            </Link>
          </motion.div>

          {/* Social proof stars */}
          <motion.div
            className="flex items-center justify-center gap-2 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <FaStar key={i} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <span className="text-white/40 text-sm">Loved by 125,000+ cinephiles</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FiChevronDown className="text-white/30 text-2xl" />
        </motion.div>
      </section>

      {/* ── Stats ─────────────────────────────────────── */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="font-display font-black text-3xl md:text-4xl gradient-text mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white/40 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending Movies ───────────────────────────── */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="section-title mb-2">🔥 Trending Now</h2>
            <p className="section-subtitle">The most talked-about films this week</p>
          </div>
          <Link to="/signup" className="btn-ghost text-sm py-2 px-4 flex items-center gap-2" id="see-all-btn">
            See All <FiArrowRight className="text-sm" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {MOCK_MOVIES.slice(0, 8).map((movie, i) => (
            <motion.div
              key={movie.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <Link to="/signup">
                <div className="glass rounded-2xl overflow-hidden">
                  <div className="relative aspect-[2/3]">
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <FaStar className="text-yellow-400 text-xs" />
                        <span className="text-white text-xs font-bold">{movie.rating}</span>
                      </div>
                      <h3 className="text-white font-semibold text-sm truncate">{movie.title}</h3>
                      <p className="text-white/50 text-xs">{movie.year}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ──────────────────────────────────── */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title mb-3">Why CineVerse?</h2>
            <p className="section-subtitle max-w-xl mx-auto">
              Everything you need to explore cinema — beautifully designed and effortlessly powerful.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                className="glass-hover rounded-2xl p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl mb-4">{feat.icon}</div>
                <h3 className="text-white font-semibold mb-2">{feat.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top Reviews ───────────────────────────────── */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title mb-3">💬 What Cinephiles Say</h2>
            <p className="section-subtitle">Real reviews from our passionate community</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah M.', movie: 'Oppenheimer', rating: 5, text: 'An absolute masterpiece. Nolan at his finest — the practical effects and practical storytelling are unmatched.' },
              { name: 'James K.', movie: 'Dune: Part Two', rating: 5, text: 'Visually breathtaking. Villeneuve has created something that will be studied by filmmakers for decades.' },
              { name: 'Priya R.', movie: 'Poor Things', rating: 4, text: 'Bizarre, beautiful, and utterly original. Emma Stone deserved every award she received for this role.' },
            ].map((review, i) => (
              <motion.div
                key={i}
                className="glass rounded-2xl p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <FaStar key={j} className="text-yellow-400 text-sm" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">{review.name}</span>
                  <span className="badge-primary text-xs">{review.movie}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="py-20 px-4 md:px-8">
        <motion.div
          className="max-w-3xl mx-auto text-center glass rounded-3xl p-12 border border-primary-500/20 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-glow-red pointer-events-none" />
          <div className="relative z-10">
            <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-4">
              Ready to join the conversation?
            </h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">
              Create your free account and start discovering, rating, and reviewing movies today.
            </p>
            <Link to="/signup" className="btn-primary text-base inline-flex items-center gap-2" id="cta-signup-btn">
              Get Started — It's Free
              <FiArrowRight />
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}

export default LandingPage
