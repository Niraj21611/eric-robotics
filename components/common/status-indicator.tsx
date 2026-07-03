import * as React from 'react';
import { cn } from '../../lib/utils';
import { RobotConnectionStatus, RobotOperationMode } from '../../types';

interface StatusIndicatorProps {
  status: RobotConnectionStatus | RobotOperationMode;
  className?: string;
  showText?: boolean;
}

export function StatusIndicator({
  status,
  className,
  showText = false,
}: StatusIndicatorProps) {
  let colorClass = 'bg-zinc-650';
  let pulseClass = '';
  let label = 'Unknown';

  switch (status) {
    case 'connected':
      colorClass = 'bg-emerald-500';
      pulseClass = 'animate-ping bg-emerald-500';
      label = 'Connected';
      break;
    case 'disconnected':
      colorClass = 'bg-zinc-600';
      label = 'Disconnected';
      break;
    case 'reconnecting':
      colorClass = 'bg-amber-500';
      pulseClass = 'animate-ping bg-amber-500';
      label = 'Reconnecting';
      break;
    case 'autonomous':
      colorClass = 'bg-blue-500';
      pulseClass = 'animate-ping bg-blue-400';
      label = 'Autonomous';
      break;
    case 'manual':
      colorClass = 'bg-sky-500';
      label = 'Manual teleop';
      break;
    case 'docking':
      colorClass = 'bg-purple-500';
      pulseClass = 'animate-ping bg-purple-500';
      label = 'Docking';
      break;
    case 'estop':
      colorClass = 'bg-red-500';
      pulseClass = 'animate-ping bg-red-400';
      label = 'E-STOP Active';
      break;
  }

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <div className="relative flex h-2.5 w-2.5">
        {pulseClass && (
          <span
            className={cn(
              'absolute inline-flex h-full w-full rounded-full opacity-75',
              pulseClass
            )}
          />
        )}
        <span
          className={cn('relative inline-flex rounded-full h-2.5 w-2.5', colorClass)}
        />
      </div>
      {showText && (
        <span className="text-xs font-mono font-medium text-zinc-300">
          {label}
        </span>
      )}
    </div>
  );
}
export default StatusIndicator;
