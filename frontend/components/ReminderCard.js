'use client';

import { motion } from 'framer-motion';
import AquaButton from './AquaButton';

export default function ReminderCard({ 
  reminder,
  onToggle,
  onDelete 
}) {
  const {
    reminderId,
    type,
    schedule,
    message,
    active
  } = reminder;

  const getTypeEmoji = () => {
    switch (type) {
      case 'hydration': return '💧';
      case 'wellness': return '🧘';
      case 'custom': return '✨';
      default: return '⏰';
    }
  };

  const formatTimes = () => {
    if (schedule?.times?.length) {
      return schedule.times.slice(0, 3).join(', ') + (schedule.times.length > 3 ? '...' : '');
    }
    return 'Not set';
  };

  return (
    <motion.div 
      className={`flex justify-between items-center p-5 bg-white rounded-xl border border-navy/10 shadow-card transition-all duration-300 hover:shadow-card-md ${!active ? 'opacity-60 bg-navy/[0.02]' : ''} max-md:flex-col max-md:items-start max-md:gap-4`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      layout
    >
      <div className="flex items-center gap-4">
        <span className="text-4xl">{getTypeEmoji()}</span>
        <div className="flex flex-col gap-1">
          <h4 className="text-base font-semibold text-navy">
            {type.charAt(0).toUpperCase() + type.slice(1)} Reminder
          </h4>
          <p className="text-sm text-aqua">🕐 {formatTimes()}</p>
          {message && (
            <p className="text-xs text-navy/70 italic max-w-[250px] truncate">
              "{message}"
            </p>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-4 max-md:w-full max-md:justify-end">
        {/* Toggle Switch */}
        <label className="relative w-12 h-6.5 cursor-pointer">
          <input
            type="checkbox"
            checked={active}
            onChange={() => onToggle && onToggle(reminderId, !active)}
            className="sr-only peer"
          />
          <span className="absolute inset-0 bg-navy/20 rounded-full transition-colors peer-checked:bg-aqua"></span>
          <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-[22px]"></span>
        </label>
        
        <button 
          className="text-xl p-2 rounded-lg transition-colors hover:bg-coral/15"
          onClick={() => onDelete && onDelete(reminderId)}
          aria-label="Delete reminder"
        >
          🗑️
        </button>
      </div>
    </motion.div>
  );
}
