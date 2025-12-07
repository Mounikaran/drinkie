'use client'

import { motion } from 'framer-motion'

const AquaButton = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'font-medium rounded-3xl transition-all duration-200 active:scale-95'
  
  const variants = {
    primary: `bg-aqua text-white button-shadow hover:bg-aqua-600 ${
      !disabled ? 'hover:shadow-lg' : ''
    }`,
    secondary: 'bg-coral text-white soft-shadow hover:bg-coral-600',
    outline: 'border-2 border-aqua text-aqua dark:text-aqua bg-transparent hover:bg-aqua hover:text-white dark:hover:text-white',
    ghost: 'text-aqua dark:text-aqua hover:bg-aqua/10 dark:hover:bg-aqua/20'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }
  
  const disabledClasses = disabled || loading 
    ? 'opacity-50 cursor-not-allowed' 
    : 'cursor-pointer'

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`}
      whileTap={{ scale: disabled || loading ? 1 : 0.95 }}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
          Loading...
        </div>
      ) : (
        children
      )}
    </motion.button>
  )
}

export default AquaButton