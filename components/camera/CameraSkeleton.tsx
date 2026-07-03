'use client';

import * as React from 'react';
import { Loader2 } from 'lucide-react';

export function CameraSkeleton() {
  return (
    <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center p-6 space-y-4 select-none z-10">
      {/* Industrial grid backdrop pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-10" />

      {/* Futuristic camera lens placeholder circle */}
      <div className="relative w-20 h-20 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900/50 shadow-inner">
        <div className="w-12 h-12 rounded-full border border-dashed border-zinc-700 flex items-center justify-center animate-spin-slow">
          <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
        </div>
        <div className="absolute inset-2 rounded-full border border-blue-500/10 pointer-events-none" />
      </div>

      <div className="flex flex-col items-center space-y-1.5 text-center z-10">
        <p className="text-xs font-mono font-semibold text-zinc-300 tracking-widest uppercase animate-pulse">
          Connecting to Camera...
        </p>
        <p className="text-[10px] font-mono text-zinc-550 tracking-wider">
          Initializing stream buffer & decoding RTSP payload
        </p>
      </div>

      {/* Frame corners */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-zinc-800 pointer-events-none" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-zinc-800 pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-zinc-800 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-zinc-800 pointer-events-none" />
    </div>
  );
}
export default CameraSkeleton;
