'use client';

import * as React from 'react';
import { RecordingIndicator } from './RecordingIndicator';
import { CameraTimestamp } from './CameraTimestamp';
import { cn } from '../../lib/utils';

interface CameraOverlayProps {
  cameraName: string;
  isFullscreen: boolean;
  onFullscreenToggle: () => void;
  statusText?: string;
  className?: string;
}

export function CameraOverlay({
  cameraName,
  isFullscreen,
  onFullscreenToggle,
  statusText = 'Decoded (H.264)',
  className,
}: CameraOverlayProps) {
  return (
    <div
      className={cn(
        'absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 select-none',
        className
      )}
    >
      {/* Top HUD Area */}
      <div className="flex items-start justify-between w-full pointer-events-auto">
        <RecordingIndicator cameraName={cameraName} />

        <div className="flex items-center space-x-2">
          <div className="hidden sm:block bg-zinc-950/85 backdrop-blur-sm border border-zinc-800 rounded px-2.5 py-1 font-mono text-[9px] text-zinc-400 shadow-md">
            {statusText}
          </div>
          <CameraTimestamp />
        </div>
      </div>

      {/* Bottom Ambient Dark Gradient Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/95 via-black/40 to-transparent -z-10 pointer-events-none" />
    </div>
  );
}
export default CameraOverlay;
