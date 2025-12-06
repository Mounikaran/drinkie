'use client';

import { motion } from 'framer-motion';

export default function AquaCard({ 
  children, 
  variant = 'default',
  padding = 'medium',
  hover = true,
  className = '',
  ...props 
}) {
  const variantClasses = {
    default: 'bg-white border border-navy/5 shadow-card',
    aqua: 'bg-gradient-to-br from-aqua/5 to-aqua/[0.02] border-2 border-aqua',
    coral: 'bg-gradient-to-br from-coral/5 to-coral/[0.02] border-2 border-coral',
    glass: 'bg-white/70 backdrop-blur-md border border-white/30',
  };

  const paddingClasses = {
    none: 'p-0',
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8',
  };

  return (
    <motion.div
      className={`
        rounded-2xl
        ${variantClasses[variant]}
        ${paddingClasses[padding]}
        ${hover ? 'hover:-translate-y-1 hover:shadow-card-md transition-all duration-300' : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
