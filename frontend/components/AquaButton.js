'use client';

import { motion } from 'framer-motion';

export default function AquaButton({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  fullWidth = false,
  className = '',
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-gradient-to-br from-aqua to-aqua-dark text-white shadow-aqua hover:shadow-aqua-lg rounded-xl',
    secondary: 'bg-gradient-to-br from-coral to-coral-dark text-white shadow-coral rounded-xl',
    outline: 'bg-transparent text-aqua border-2 border-aqua hover:bg-aqua/10 rounded-xl',
    ghost: 'bg-transparent text-navy hover:bg-navy/5 rounded-xl',
  };

  const sizeClasses = {
    small: 'px-4 py-2 text-sm rounded-lg',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg rounded-2xl',
  };

  return (
    <motion.button
      type={type}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${loading ? 'pointer-events-none' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      onClick={onClick}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...props}
    >
      {loading ? (
        <span className="animate-spin-slow inline-block">💧</span>
      ) : (
        children
      )}
    </motion.button>
  );
}
