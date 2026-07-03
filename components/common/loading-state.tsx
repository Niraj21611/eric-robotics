import * as React from 'react';
import { cn } from '../../lib/utils';

interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export function LoadingState({
  message = 'Loading telemetry...',
  size = 'default',
  className,
}: LoadingStateProps) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    default: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-6 space-y-3',
        className
      )}
    >
      <div
        className={cn(
          'rounded-full border-zinc-800 border-t-blue-500 border-b-blue-500/30 animate-spin',
          sizeClasses[size]
        )}
      />
      {message && (
        <p className="text-[10px] font-mono text-zinc-400 tracking-wider uppercase animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
}
export default LoadingState;
