'use client';

import * as React from 'react';
import { Power } from 'lucide-react';
import { useDashboardState } from '../../hooks/use-dashboard-state';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function FloatingEmergencyStop() {
  const { emergencyStop, toggleEmergencyStop } = useDashboardState();

  return (
    <motion.button
      onClick={toggleEmergencyStop}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label={
        emergencyStop
          ? 'Release emergency stop lockout'
          : 'Activate emergency stop system lock'
      }
      className={cn(
        'fixed bottom-6 right-6 z-50 flex flex-col items-center justify-center w-16 h-16 rounded-full border shadow-2xl transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500 cursor-pointer select-none',
        emergencyStop
          ? 'bg-red-650 border-red-500 text-white animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.6)]'
          : 'bg-red-800 hover:bg-red-700 border-red-900 text-red-100 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
      )}
    >
      <Power className="w-5 h-5 stroke-[2.5]" />
      <span className="text-[7px] font-mono font-bold tracking-widest mt-1 uppercase">
        {emergencyStop ? 'ENGAGED' : 'E-STOP'}
      </span>
    </motion.button>
  );
}
export default FloatingEmergencyStop;
