'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const InputField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  required = false,
  icon: Icon,
  className = '',
  ...props
}) => {
  const [focused, setFocused] = useState(false)

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-navy dark:text-dark-text mb-2">
          {label} {required && <span className="text-coral">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-navy/50 dark:text-dark-muted">
            <Icon size={20} />
          </div>
        )}
        
        <motion.input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
            className={`
            w-full rounded-2xl border-2 transition-all duration-200
            ${Icon ? 'pl-11 pr-4' : 'px-4'} py-3
            ${focused 
              ? 'border-aqua ring-2 ring-aqua/20' 
              : error 
                ? 'border-coral ring-2 ring-coral/20' 
                : 'border-gray-200 dark:border-dark-surface hover:border-gray-300 dark:hover:border-dark-muted'
            }
            ${disabled ? 'bg-gray-50 dark:bg-dark-surface text-gray-500 dark:text-dark-muted cursor-not-allowed' : 'bg-white dark:bg-dark-card text-navy dark:text-dark-text'}
            placeholder-gray-400 dark:placeholder-dark-muted text-base
          `}
          animate={{
            scale: focused ? 1.02 : 1,
          }}
          transition={{ duration: 0.2 }}
          {...props}
        />
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-coral"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

export default InputField