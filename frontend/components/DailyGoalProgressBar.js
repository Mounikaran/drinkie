'use client';

import { motion } from 'framer-motion';

export default function DailyGoalProgressBar({ 
  current = 0, 
  goal = 2000,
  unit = 'ml'
}) {
  const percentage = Math.min((current / goal) * 100, 100);
  const isComplete = percentage >= 100;

  const getMessage = () => {
    if (percentage >= 100) return "🎉 Goal achieved! You're amazing!";
    if (percentage >= 75) return "💪 Almost there! Keep going!";
    if (percentage >= 50) return "🌊 Halfway done! Great progress!";
    if (percentage >= 25) return "💧 Good start! Keep sipping!";
    return "🌱 Let's start hydrating!";
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-card">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-extrabold text-aqua">{current}</span>
          <span className="text-xl text-navy/30 mx-1">/</span>
          <span className="text-lg font-medium text-navy/70">{goal} {unit}</span>
        </div>
        <span className={`text-2xl font-bold ${isComplete ? 'text-coral' : 'text-aqua'} transition-colors`}>
          {Math.round(percentage)}%
        </span>
      </div>
      
      {/* Progress bar */}
      <div className="mb-4">
        <div className="h-6 bg-aqua/10 rounded-full overflow-hidden relative">
          <motion.div 
            className={`h-full rounded-full absolute top-0 left-0 ${isComplete ? 'bg-gradient-to-r from-coral to-coral-dark' : 'bg-gradient-to-r from-aqua to-aqua-dark'}`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
          
          {/* Wave effect */}
          <motion.div 
            className="h-full absolute top-0 left-0 bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:50%_100%]"
            style={{ width: `${percentage}%` }}
            animate={{ backgroundPosition: ['0 0', '100% 0'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        
        {/* Droplets */}
        <div className="flex justify-between px-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className={`text-xl transition-all duration-150 ${percentage >= (i + 1) * 20 ? 'opacity-100 scale-110' : 'opacity-30'}`}
            >
              💧
            </span>
          ))}
        </div>
      </div>
      
      <p className="text-center text-sm font-medium text-navy">{getMessage()}</p>
    </div>
  );
}
