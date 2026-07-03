'use client';

import * as React from 'react';
import { Power } from 'lucide-react';
import { cn } from '../../lib/utils';

interface EmergencyButtonProps {
  isStopped: boolean;
  onClick?: () => void;
  className?: string;
}

export function EmergencyButton({
  isStopped,
  onClick,
  className,
}: EmergencyButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative group flex items-center justify-center p-[1px] rounded-lg border transition-all duration-300 cursor-pointer overflow-hidden select-none active:scale-[0.97]',
        isStopped
          ? 'bg-red-950 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.45)]'
          : 'bg-zinc-900 hover:bg-red-950/20 border-zinc-800 hover:border-red-900/40 shadow-lg',
        className
      )}
    >
      <div className="relative px-3 py-1.5 flex items-center space-x-2 bg-black/35 rounded-[7px] w-full h-full">
        <div className="relative flex h-2 w-2">
          {isStopped && (
            <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping bg-red-400" />
          )}
          <span
            className={cn(
              'relative inline-flex rounded-full h-2 w-2 transition-colors duration-300',
              isStopped ? 'bg-red-500' : 'bg-zinc-600 group-hover:bg-red-500/70'
            )}
          />
        </div>

        <span
          className={cn(
            'text-[9px] font-mono font-bold tracking-widest uppercase transition-colors duration-300 flex items-center space-x-1',
            isStopped ? 'text-red-400' : 'text-zinc-400 group-hover:text-red-400'
          )}
        >
          <Power className="w-3 h-3 mr-0.5" />
          <span>{isStopped ? 'ESTOP ENGAGED' : 'ESTOP SIGNAL'}</span>
        </span>
      </div>
    </button>
  );
}
export default EmergencyButton;
