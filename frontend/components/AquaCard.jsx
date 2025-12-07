'use client'

import { motion } from 'framer-motion'

const AquaCard = ({
  children,
  className = '',
  animated = true,
  padding = 'p-6',
  ...props
}) => {
  const baseClasses = `bg-white dark:bg-dark-card rounded-3xl card-shadow ${padding} ${className}`

  if (!animated) {
    return (
      <div className={baseClasses} {...props}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={baseClasses}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default AquaCard