'use client';

import * as React from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

interface MissionButtonProps {
  status: 'idle' | 'running' | 'paused';
  onClick?: () => void;
  className?: string;
}

export function MissionButton({
  status,
  onClick,
  className,
}: MissionButtonProps) {
  return (
    <Button
      variant={status === 'running' ? 'outline' : 'glow'}
      onClick={onClick}
      className={cn(
        'flex items-center space-x-1.5 h-8 font-mono text-[9px] uppercase cursor-pointer select-none border tracking-wider',
        status === 'running'
          ? 'border-zinc-700 hover:bg-zinc-800 text-zinc-300'
          : 'shadow-[0_0_12px_rgba(16,185,129,0.25)]',
        className
      )}
    >
      {status === 'idle' && (
        <>
          <Play className="w-3 h-3 fill-current" />
          <span>Start Mission</span>
        </>
      )}
      {status === 'running' && (
        <>
          <Pause className="w-3 h-3" />
          <span>Pause Mission</span>
        </>
      )}
      {status === 'paused' && (
        <>
          <Play className="w-3 h-3 fill-current" />
          <span>Resume Mission</span>
        </>
      )}
    </Button>
  );
}
export default MissionButton;
