'use client';

import * as React from 'react';
import { Cpu, Hand } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardState, DashboardMode } from '../../hooks/use-dashboard-state';

interface ModeToggleProps {
  className?: string;
}

export function ModeToggle({ className }: ModeToggleProps) {
  const { mode, setMode, emergencyStop } = useDashboardState();

  const modes = [
    { id: 'MANUAL' as DashboardMode, label: 'Manual', icon: Hand },
    { id: 'AUTO' as DashboardMode, label: 'Auto', icon: Cpu },
  ];

  return (
    <div
      className={cn(
        'flex bg-zinc-950/80 border border-zinc-850 rounded-lg p-0.5 space-x-0.5 select-none',
        className
      )}
    >
      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = mode === m.id;

        return (
          <button
            key={m.id}
            disabled={emergencyStop}
            onClick={() => setMode(m.id)}
            className={cn(
              'flex items-center space-x-1 px-2.5 py-1 rounded-[5px] text-[9px] font-mono tracking-wider uppercase transition-all duration-150 cursor-pointer border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed',
              isActive
                ? 'bg-blue-600/15 border-blue-500/20 text-blue-400 font-semibold'
                : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-350'
            )}
          >
            <Icon className="w-3 h-3" />
            <span>{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}
export default ModeToggle;
