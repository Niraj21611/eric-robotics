'use client';

import * as React from 'react';
import { Zap } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BatteryIndicatorProps {
  level: number;
  voltage?: number;
  isCharging?: boolean;
  className?: string;
}

export function BatteryIndicator({
  level,
  voltage,
  isCharging = false,
  className,
}: BatteryIndicatorProps) {
  let colorClass = 'text-emerald-500';
  let barColorClass = 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]';

  if (level <= 15) {
    colorClass = 'text-red-500';
    barColorClass = 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)] animate-pulse';
  } else if (level <= 25) {
    colorClass = 'text-amber-500';
    barColorClass = 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]';
  }

  return (
    <div
      className={cn(
        'flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/85 px-2.5 py-1 rounded-md select-none',
        className
      )}
    >
      <div className="relative w-6 h-3 border border-zinc-700 rounded-[3px] p-[1.5px] flex items-center">
        {/* Battery Level Fill */}
        <div
          className={cn('h-full rounded-[1.5px] transition-all duration-300', barColorClass)}
          style={{ width: `${level}%` }}
        />
        {/* Battery terminal tip */}
        <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[1.5px] h-1.5 bg-zinc-700 rounded-r-[1px]" />
      </div>

      <div className="flex flex-col text-[9px] font-mono leading-tight">
        <div className="flex items-center space-x-0.5">
          <span className={cn('font-bold', colorClass)}>{level}%</span>
          {isCharging && <Zap className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400 animate-bounce" />}
        </div>
        {voltage && <span className="text-[7.5px] text-zinc-550">{voltage.toFixed(1)}V</span>}
      </div>
    </div>
  );
}
export default BatteryIndicator;
