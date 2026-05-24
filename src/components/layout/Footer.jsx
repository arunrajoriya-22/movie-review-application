import React from 'react'
import { Link } from 'react-router-dom'
import { FiFilm, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center">
                <FiFilm className="text-white text-sm" />
              </div>
              <span className="font-display font-bold text-white text-xl">
                Cine<span className="gradient-text">Verse</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The most cinematic movie review platform. Discover, rate, and share your love for cinema.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: <FiGithub />, href: '#', id: 'footer-github' },
                { icon: <FiTwitter />, href: '#', id: 'footer-twitter' },
                { icon: <FiInstagram />, href: '#', id: 'footer-instagram' },
              ].map((social) => (
                <motion.a
                  key={social.id}
                  href={social.href}
                  id={social.id}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/40 hover:text-primary-400 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', to: '/home' },
                { label: 'Movies', to: '/home' },
                { label: 'My Profile', to: '/profile' },
                { label: 'Reviews', to: '/home' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/40 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Account</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Sign In', to: '/login' },
                { label: 'Create Account', to: '/signup' },
                { label: 'Privacy Policy', to: '#' },
                { label: 'Terms of Service', to: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/40 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © 2024 CineVerse. Built with ❤️ for cinephiles.
          </p>
          <p className="text-white/30 text-xs">
            Powered by React + Spring Boot
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
