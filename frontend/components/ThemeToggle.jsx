'use client'

import { motion } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from '@/lib/theme'

const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme, loading } = useTheme()

  if (loading) {
    return (
      <div className={`w-12 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse ${className}`} />
    )
  }

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
        isDark ? 'bg-navy' : 'bg-aqua'
      } ${className}`}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      {/* Toggle background */}
      <motion.div
        className="absolute inset-0.5 rounded-full bg-white dark:bg-dark-surface"
        animate={{
          x: isDark ? 28 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
      
      {/* Sun icon */}
      <motion.div
        className="absolute left-1 top-1 w-5 h-5 flex items-center justify-center"
        animate={{
          opacity: isDark ? 0 : 1,
          scale: isDark ? 0.5 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        <FiSun className="text-aqua text-sm" />
      </motion.div>
      
      {/* Moon icon */}
      <motion.div
        className="absolute right-1 top-1 w-5 h-5 flex items-center justify-center"
        animate={{
          opacity: isDark ? 1 : 0,
          scale: isDark ? 1 : 0.5,
        }}
        transition={{ duration: 0.2 }}
      >
        <FiMoon className="text-navy text-sm" />
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle