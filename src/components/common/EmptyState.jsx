import React from 'react'
import { motion } from 'framer-motion'

const EmptyState = ({ icon, title, description, action }) => (
  <motion.div
    className="flex flex-col items-center justify-center py-20 text-center"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="text-6xl mb-6 opacity-30">{icon || '🎬'}</div>
    <h3 className="text-white/60 font-display font-semibold text-xl mb-2">{title || 'Nothing here yet'}</h3>
    <p className="text-white/30 text-sm max-w-xs">{description || 'Check back later.'}</p>
    {action && <div className="mt-6">{action}</div>}
  </motion.div>
)

export default EmptyState
