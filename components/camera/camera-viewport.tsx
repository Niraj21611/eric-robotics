'use client';

import * as React from 'react';
import { CameraStreamConfig, CameraResolution } from '../../types';
import { Card, CardContent } from '../ui/card';
import { CameraControls } from './camera-controls';
import { cn } from '../../lib/utils';
import { VideoOff } from 'lucide-react';

interface CameraViewportProps {
  feed: CameraStreamConfig;
  className?: string;
}

export function CameraViewport({ feed, className }: CameraViewportProps) {
  const [isPlaying, setIsPlaying] = React.useState(feed.isLive);
  const [resolution, setResolution] = React.useState<CameraResolution>(
    feed.resolution
  );

  return (
    <Card
      className={cn(
        'relative overflow-hidden group border-zinc-850 bg-black flex flex-col min-h-[220px] transition-all duration-300',
        className
      )}
    >
      <CardContent className="p-0 flex-1 relative min-h-0">
        {/* Camera Feed Video Element */}
        <div className="absolute inset-0 bg-zinc-950 flex items-center justify-center">
          {isPlaying ? (
            <video
              src={feed.sourceUrl}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-75 group-hover:opacity-85 transition-opacity duration-300"
            />
          ) : (
            <div className="flex flex-col items-center justify-center space-y-2 text-zinc-600">
              <VideoOff className="w-8 h-8 stroke-[1.2]" />
              <span className="text-[10px] uppercase font-mono tracking-widest">
                Camera Standby
              </span>
            </div>
          )}
        </div>

        {/* HUD Info Overlay (Top Left) */}
        <div className="absolute top-3 left-3 bg-zinc-950/85 backdrop-blur-sm border border-zinc-800 rounded px-2.5 py-1 flex items-center space-x-2 pointer-events-none select-none">
          <span
            className={cn(
              'w-1.5 h-1.5 rounded-full',
              isPlaying ? 'bg-red-500 animate-pulse' : 'bg-zinc-650'
            )}
          />
          <span className="text-[10px] font-mono tracking-wider font-semibold text-zinc-200 uppercase">
            {feed.name}
          </span>
        </div>

        {/* HUD Stats Overlay (Top Right) */}
        <div className="absolute top-3 right-3 bg-zinc-950/85 backdrop-blur-sm border border-zinc-800 rounded px-2.5 py-1 flex items-center space-x-3 pointer-events-none select-none text-[9px] font-mono text-zinc-400">
          <span>{resolution}</span>
          <span>{feed.fps} FPS</span>
          <span>{feed.latency}ms</span>
        </div>

        {/* Viewport Control Panel Overlay (Bottom overlay) */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <CameraControls
            isPlaying={isPlaying}
            onPlayToggle={() => setIsPlaying(!isPlaying)}
            resolution={resolution}
            onResolutionChange={setResolution}
          />
        </div>
      </CardContent>
    </Card>
  );
}
export default CameraViewport;
