'use client'

import { motion } from 'framer-motion'
import { format } from 'date-fns'

const WaterLogCard = ({ 
  log, 
  onEdit, 
  onDelete, 
  className = '' 
}) => {
  const { amount, timestamp, note } = log

  return (
    <motion.div
      className={`bg-white dark:bg-dark-card rounded-2xl p-4 soft-shadow ${className}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-aqua/10 dark:bg-aqua/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">💧</span>
          </div>
          
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-navy dark:text-dark-text">{amount}ml</span>
              <span className="text-sm text-navy/60 dark:text-dark-muted">
                {format(new Date(timestamp), 'HH:mm')}
              </span>
            </div>
            {note && (
              <p className="text-sm text-navy/70 dark:text-dark-muted mt-1">{note}</p>
            )}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit?.(log)}
            className="p-2 text-aqua hover:bg-aqua/10 dark:hover:bg-aqua/20 rounded-full transition-colors"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete?.(log.logId)}
            className="p-2 text-coral hover:bg-coral/10 dark:hover:bg-coral/20 rounded-full transition-colors"
          >
            🗑️
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default WaterLogCard