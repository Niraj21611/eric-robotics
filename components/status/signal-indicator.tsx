'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

interface SignalIndicatorProps {
  pingMs: number;
  connected: boolean;
  className?: string;
}

export function SignalIndicator({
  pingMs,
  connected,
  className,
}: SignalIndicatorProps) {
  let barsCount = 0;
  let barColor = 'bg-zinc-700';
  let latencyText = 'Offline';
  let latencyColor = 'text-zinc-550';

  if (connected) {
    if (pingMs <= 40) {
      barsCount = 4;
      barColor = 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.3)]';
      latencyColor = 'text-emerald-400';
    } else if (pingMs <= 100) {
      barsCount = 3;
      barColor = 'bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.3)]';
      latencyColor = 'text-blue-400';
    } else if (pingMs <= 250) {
      barsCount = 2;
      barColor = 'bg-amber-500';
      latencyColor = 'text-amber-400';
    } else {
      barsCount = 1;
      barColor = 'bg-red-500 animate-pulse';
      latencyColor = 'text-red-400';
    }
    latencyText = `${pingMs}ms`;
  }

  return (
    <div
      className={cn(
        'flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/85 px-2.5 py-1 rounded-md select-none',
        className
      )}
    >
      {/* RSSI bars wrapper */}
      <div className="flex items-end space-x-0.5 h-3.5 w-5">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={cn(
              'w-[3px] rounded-[1px] transition-all duration-300',
              bar <= barsCount ? barColor : 'bg-zinc-800'
            )}
            style={{ height: `${bar * 25}%` }}
          />
        ))}
      </div>

      <div className="flex flex-col text-[9px] font-mono leading-tight">
        <span className="text-zinc-550 uppercase tracking-widest text-[7.5px]">
          Signal
        </span>
        <span className={cn('font-bold', latencyColor)}>{latencyText}</span>
      </div>
    </div>
  );
}
export default SignalIndicator;
