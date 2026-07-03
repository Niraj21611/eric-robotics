'use client';

import * as React from 'react';

interface LoaderProps {
  progress: number;
}

export function Loader({ progress }: LoaderProps) {
  return (
    <div className="absolute inset-0 bg-zinc-950/75 backdrop-blur-sm flex flex-col items-center justify-center space-y-3 select-none z-20">
      <div className="relative flex items-center justify-center">
        {/* Animated spinner core */}
        <div className="w-14 h-14 rounded-full border border-zinc-800 border-t-blue-500 animate-spin" />
        <span className="absolute text-[10px] font-mono font-semibold text-zinc-300">
          {progress}%
        </span>
      </div>
      <div className="text-center space-y-1">
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-semibold animate-pulse">
          Streaming PCD Data...
        </p>
        <p className="text-[8px] font-mono text-zinc-600">
          Allocating dynamic buffers inside GPU
        </p>
      </div>
    </div>
  );
}
export default Loader;
