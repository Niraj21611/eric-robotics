'use client';

import * as React from 'react';
import { Play } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import { useDashboardState } from '../../hooks/use-dashboard-state';

interface MissionButtonProps {
  className?: string;
}

export function MissionButton({ className }: MissionButtonProps) {
  const { missionStatus, setMissionStatus, emergencyStop } = useDashboardState();

  const handleInitiate = () => {
    if (emergencyStop || missionStatus === 'RUNNING') return;
    setMissionStatus('RUNNING');
  };

  const isRunning = missionStatus === 'RUNNING';

  return (
    <Button
      variant={isRunning ? 'outline' : 'glow'}
      onClick={handleInitiate}
      disabled={emergencyStop || isRunning}
      className={cn(
        'flex items-center space-x-1.5 h-8 font-mono text-[9px] uppercase cursor-pointer select-none border tracking-wider disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200',
        isRunning
          ? 'border-zinc-800 bg-zinc-900/50 text-blue-400 font-semibold'
          : 'shadow-[0_0_12px_rgba(16,185,129,0.25)]',
        className
      )}
    >
      <Play className={cn('w-3 h-3', isRunning ? 'text-blue-400 fill-current animate-pulse' : 'fill-current')} />
      <span>{isRunning ? 'Running...' : 'Initiate'}</span>
    </Button>
  );
}
export default MissionButton;
