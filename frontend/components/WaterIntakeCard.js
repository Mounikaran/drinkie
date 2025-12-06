'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AquaCard from './AquaCard';
import AquaButton from './AquaButton';

const QUICK_AMOUNTS = [
  { amount: 250, emoji: '🥤', label: 'Glass' },
  { amount: 500, emoji: '🍶', label: 'Bottle' },
  { amount: 750, emoji: '🫗', label: 'Large' },
];

export default function WaterIntakeCard({ onLog, loading = false }) {
  const [customAmount, setCustomAmount] = useState('');

  const handleQuickLog = (amount) => {
    onLog && onLog(amount);
  };

  const handleCustomLog = () => {
    const amount = parseInt(customAmount);
    if (amount > 0 && amount <= 5000) {
      onLog && onLog(amount);
      setCustomAmount('');
    }
  };

  return (
    <AquaCard variant="aqua" className="max-w-full">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">💧</span>
        <h3 className="text-xl font-semibold text-navy">Log Water Intake</h3>
      </div>
      
      <div className="grid grid-cols-3 gap-3 mb-6">
        {QUICK_AMOUNTS.map(({ amount, emoji, label }) => (
          <motion.button
            key={amount}
            className="flex flex-col items-center gap-1 p-4 bg-white border-2 border-aqua/20 rounded-xl cursor-pointer transition-all duration-150 hover:border-aqua hover:bg-aqua/5 disabled:opacity-60 disabled:cursor-not-allowed"
            onClick={() => handleQuickLog(amount)}
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-3xl">{emoji}</span>
            <span className="text-sm font-semibold text-navy">{label}</span>
            <span className="text-xs text-aqua font-medium">{amount}ml</span>
          </motion.button>
        ))}
      </div>

      <div className="border-t border-aqua/15 pt-4">
        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Custom amount (ml)"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            min="1"
            max="5000"
            className="flex-1 px-4 py-3 border-2 border-aqua/20 rounded-xl text-sm focus:outline-none focus:border-aqua"
          />
          <AquaButton 
            onClick={handleCustomLog}
            disabled={!customAmount || loading}
            size="small"
          >
            Add
          </AquaButton>
        </div>
      </div>
    </AquaCard>
  );
}
