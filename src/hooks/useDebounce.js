import { useState, useEffect } from 'react'

/**
 * Debounce hook — delays updating a value until after a delay
 * @param {any} value - The value to debounce
 * @param {number} delay - Delay in milliseconds
 */
const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

export default useDebounce
