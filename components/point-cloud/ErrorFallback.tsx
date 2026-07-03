'use client';

import * as React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';

interface ErrorFallbackProps {
  error: string | null;
  onRetry: () => void;
}

export function ErrorFallback({ error, onRetry }: ErrorFallbackProps) {
  return (
    <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center p-6 space-y-4 select-none z-20 border border-zinc-900/60 rounded-xl">
      <div className="w-11 h-11 rounded-full bg-red-950/30 border border-red-500/20 flex items-center justify-center text-red-500">
        <AlertTriangle className="w-4.5 h-4.5" />
      </div>

      <div className="text-center space-y-1 max-w-xs">
        <p className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
          Unable to load point cloud.
        </p>
        <p className="text-[9px] font-mono text-zinc-550 break-words leading-relaxed">
          {error || 'The requested PCD file is missing or formatted incorrectly.'}
        </p>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={onRetry}
        aria-label="Retry loading point cloud"
        className="flex items-center space-x-1.5 h-8 font-mono text-[9px] border-zinc-800 hover:bg-zinc-900/50 text-zinc-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 outline-none uppercase tracking-wider"
      >
        <RefreshCw className="w-3 h-3" />
        <span>Retry Connection</span>
      </Button>
    </div>
  );
}
export default ErrorFallback;
