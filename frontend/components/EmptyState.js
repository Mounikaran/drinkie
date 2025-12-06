'use client';

import { motion } from 'framer-motion';

export default function EmptyState({ 
  icon = '💧',
  title = 'Nothing here yet',
  description = 'Start by adding some data',
  action = null
}) {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center p-12 text-center bg-gradient-to-br from-coral/10 to-coral/[0.03] border-2 border-dashed border-coral rounded-2xl"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-coral to-coral-dark rounded-full mb-6 shadow-lg shadow-coral/30">
        <span className="text-4xl grayscale brightness-200">{icon}</span>
      </div>
      <h3 className="text-xl font-semibold text-navy mb-2">{title}</h3>
      <p className="text-sm text-navy/70 max-w-[280px]">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
}
