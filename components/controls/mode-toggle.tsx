'use client';

import * as React from 'react';
import { Cpu, Hand } from 'lucide-react';
import { cn } from '../../lib/utils';
import { RobotOperationMode } from '../../types/robot';

interface ModeToggleProps {
  mode: RobotOperationMode;
  onModeChange?: (mode: RobotOperationMode) => void;
  className?: string;
}

export function ModeToggle({
  mode,
  onModeChange,
  className,
}: ModeToggleProps) {
  const modes = [
    { id: 'manual' as RobotOperationMode, label: 'Manual', icon: Hand },
    { id: 'autonomous' as RobotOperationMode, label: 'Auto', icon: Cpu },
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
            onClick={() => onModeChange?.(m.id)}
            className={cn(
              'flex items-center space-x-1 px-2.5 py-1 rounded-[5px] text-[9px] font-mono tracking-wider uppercase transition-all duration-150 cursor-pointer border',
              isActive
                ? 'bg-blue-600/15 border-blue-500/20 text-blue-400 font-semibold'
                : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'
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
