'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  state: 'healthy' | 'warning' | 'error' | 'active' | 'estop' | 'offline';
  pulse?: boolean;
  className?: string;
}

export function StatusDot({
  state,
  pulse = false,
  className,
  ...props
}: StatusDotProps) {
  let colorClass = 'bg-zinc-600';
  let pulseClass = '';

  switch (state) {
    case 'healthy':
      colorClass = 'bg-emerald-500';
      if (pulse) {
        pulseClass = 'animate-ping bg-emerald-500';
      }
      break;
    case 'warning':
      colorClass = 'bg-amber-500';
      if (pulse) {
        pulseClass = 'animate-ping bg-amber-500';
      }
      break;
    case 'error':
      colorClass = 'bg-red-500';
      if (pulse) {
        pulseClass = 'animate-ping bg-red-500';
      }
      break;
    case 'active':
      colorClass = 'bg-blue-500';
      pulseClass = 'animate-ping bg-blue-500';
      break;
    case 'estop':
      colorClass = 'bg-red-500';
      pulseClass = 'animate-ping bg-red-400';
      break;
    case 'offline':
      colorClass = 'bg-zinc-650';
      break;
  }

  return (
    <span
      className={cn('relative flex h-2 w-2 select-none shrink-0', className)}
      {...props}
    >
      {pulseClass && (
        <span
          className={cn(
            'absolute inline-flex h-full w-full rounded-full opacity-75',
            pulseClass
          )}
        />
      )}
      <span
        className={cn('relative inline-flex rounded-full h-2 w-2', colorClass)}
      />
    </span>
  );
}
export default StatusDot;
