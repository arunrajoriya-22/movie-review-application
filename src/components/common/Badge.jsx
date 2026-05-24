import React from 'react'

const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'badge-primary',
    gold: 'badge-gold',
    green: 'badge-green',
    gray: 'badge bg-white/5 text-white/50 border border-white/10',
  }
  return (
    <span className={`${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
