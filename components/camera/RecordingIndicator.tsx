'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

interface RecordingIndicatorProps {
  cameraName: string;
  isRecording?: boolean;
  className?: string;
}

export function RecordingIndicator({
  cameraName,
  isRecording = true,
  className,
}: RecordingIndicatorProps) {
  return (
    <div
      className={cn(
        'flex items-center space-x-2.5 bg-zinc-950/85 backdrop-blur-sm border border-zinc-800 rounded px-3 py-1 select-none pointer-events-none shadow-md',
        className
      )}
    >
      {/* Live Pulsing Dot */}
      {isRecording && (
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>
      )}

      {/* LIVE label */}
      <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 uppercase">
        LIVE
      </span>

      {/* Separator Line */}
      <div className="h-3 w-[1px] bg-zinc-800" />

      {/* Camera Identifier */}
      <span className="text-[10px] font-mono font-semibold tracking-wider text-zinc-300 uppercase">
        {cameraName}
      </span>
    </div>
  );
}
export default RecordingIndicator;
