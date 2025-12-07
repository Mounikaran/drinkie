'use client'

import { motion } from 'framer-motion'

const ReminderCard = ({ 
  reminder, 
  onToggle, 
  onEdit, 
  onDelete, 
  className = '' 
}) => {
  const { id, time, message, enabled, days } = reminder

  const formatTime = (timeString) => {
    try {
      const [hours, minutes] = timeString.split(':')
      const hour = parseInt(hours)
      const ampm = hour >= 12 ? 'PM' : 'AM'
      const displayHour = hour % 12 || 12
      return `${displayHour}:${minutes} ${ampm}`
    } catch {
      return timeString
    }
  }

  const formatDays = (daysArray) => {
    if (!daysArray || daysArray.length === 0) return 'No days selected'
    
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    if (daysArray.length === 7) return 'Every day'
    
    return daysArray.map(day => dayNames[day]).join(', ')
  }

  return (
    <motion.div
      className={`bg-white dark:bg-dark-card rounded-2xl p-4 soft-shadow ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            enabled ? 'bg-aqua/10 dark:bg-aqua/20' : 'bg-gray-100 dark:bg-dark-surface'
          }`}>
            <span className="text-2xl">⏰</span>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className={`text-lg font-semibold ${
                enabled ? 'text-navy dark:text-dark-text' : 'text-navy/50 dark:text-dark-muted'
              }`}>
                {formatTime(time)}
              </span>
              <motion.button
                onClick={() => onToggle?.(id, !enabled)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  enabled ? 'bg-aqua' : 'bg-gray-300 dark:bg-dark-surface'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                  animate={{ x: enabled ? 26 : 2 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
            </div>
            
            <p className={`text-sm mt-1 ${
              enabled ? 'text-navy/70 dark:text-dark-text' : 'text-navy/40 dark:text-dark-muted'
            }`}>
              {message}
            </p>
            
            <p className={`text-xs mt-1 ${
              enabled ? 'text-navy/60 dark:text-dark-muted' : 'text-navy/30 dark:text-dark-muted/60'
            }`}>
              {formatDays(days)}
            </p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit?.(reminder)}
            className="p-2 text-aqua hover:bg-aqua/10 dark:hover:bg-aqua/20 rounded-full transition-colors"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete?.(id)}
            className="p-2 text-coral hover:bg-coral/10 dark:hover:bg-coral/20 rounded-full transition-colors"
          >
            🗑️
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default ReminderCard