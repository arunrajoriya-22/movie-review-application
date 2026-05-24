/**
 * Format a date string to a readable format
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
}

/**
 * Format a date to relative time (e.g., "2 days ago")
 */
export const timeAgo = (dateStr) => {
  if (!dateStr) return ''
  const now = new Date()
  const then = new Date(dateStr)
  const diff = Math.floor((now - then) / 1000)

  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`
  return formatDate(dateStr)
}

/**
 * Truncate text to a given length
 */
export const truncate = (text, maxLength = 150) => {
  if (!text || text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

/**
 * Get initials from a name (e.g., "John Doe" → "JD")
 */
export const getInitials = (name = '') => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Format large numbers (e.g., 12045 → "12K")
 */
export const formatCount = (count) => {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`
  return String(count)
}

/**
 * Generate an avatar color from a string (name-based)
 */
export const getAvatarColor = (name = '') => {
  const colors = [
    'from-rose-500 to-pink-600',
    'from-violet-500 to-purple-600',
    'from-blue-500 to-cyan-600',
    'from-emerald-500 to-teal-600',
    'from-orange-500 to-red-600',
    'from-yellow-500 to-orange-600',
  ]
  const index = name.charCodeAt(0) % colors.length
  return colors[index]
}

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/**
 * Clamp a number between min and max
 */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

/**
 * Get star rating color based on value
 */
export const getRatingColor = (rating) => {
  if (rating >= 4.5) return 'text-yellow-400'
  if (rating >= 3.5) return 'text-green-400'
  if (rating >= 2.5) return 'text-blue-400'
  return 'text-red-400'
}
