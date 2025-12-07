'use client'

import { motion } from 'framer-motion'

const AIMessageBubble = ({ 
  message, 
  loading = false, 
  className = '' 
}) => {
  if (loading) {
    return (
      <motion.div 
        className={`bg-gradient-to-r from-aqua to-aqua-400 text-white p-4 rounded-3xl rounded-bl-lg relative ${className}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <motion.div
              className="w-2 h-2 bg-white rounded-full"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
            />
            <motion.div
              className="w-2 h-2 bg-white rounded-full"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
              className="w-2 h-2 bg-white rounded-full"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
            />
          </div>
          <span className="text-sm">AI is thinking...</span>
        </div>
        
        {/* Bubble tail */}
        <div className="absolute -bottom-2 left-4 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-aqua"></div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      className={`bg-gradient-to-r from-aqua to-aqua-400 text-white p-4 rounded-3xl rounded-bl-lg relative max-w-sm ${className}`}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
    >
      <p className="text-sm leading-relaxed">{message}</p>
      
      {/* Bubble tail */}
      <div className="absolute -bottom-2 left-4 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-aqua"></div>
      
      {/* Floating animation */}
      <motion.div
        className="absolute -top-1 -right-1 w-3 h-3 bg-coral rounded-full"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  )
}

export default AIMessageBubble