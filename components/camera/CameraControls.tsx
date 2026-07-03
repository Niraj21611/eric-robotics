'use client';

import * as React from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

interface CameraControlsProps {
  isPlaying: boolean;
  onPlayToggle: () => void;
  isMuted: boolean;
  onMuteToggle: () => void;
  isFullscreen: boolean;
  onFullscreenToggle: () => void;
  className?: string;
}

export function CameraControls({
  isPlaying,
  onPlayToggle,
  isMuted,
  onMuteToggle,
  isFullscreen,
  onFullscreenToggle,
  className,
}: CameraControlsProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 rounded-lg p-2 shadow-lg select-none',
        className
      )}
    >
      <div className="flex items-center space-x-2">
        {/* Play/Pause Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onPlayToggle}
          aria-label={isPlaying ? 'Pause Camera Feed' : 'Play Camera Feed'}
          className="h-8 w-8 text-zinc-300 hover:text-white cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 outline-none"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-zinc-400 hover:text-zinc-100" />
          ) : (
            <Play className="w-4 h-4 text-zinc-400 hover:text-zinc-100 fill-zinc-400 hover:fill-zinc-100" />
          )}
        </Button>

        {/* Mute/Unmute Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onMuteToggle}
          aria-label={isMuted ? 'Unmute Stream' : 'Mute Stream'}
          className="h-8 w-8 text-zinc-300 hover:text-white cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 outline-none"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-zinc-400 hover:text-zinc-100" />
          ) : (
            <Volume2 className="w-4 h-4 text-zinc-400 hover:text-zinc-100" />
          )}
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        {/* Fullscreen Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onFullscreenToggle}
          aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className="h-8 w-8 text-zinc-300 hover:text-white cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 outline-none"
        >
          {isFullscreen ? (
            <Minimize className="w-4 h-4 text-zinc-400 hover:text-zinc-100" />
          ) : (
            <Maximize className="w-4 h-4 text-zinc-400 hover:text-zinc-100" />
          )}
        </Button>
      </div>
    </div>
  );
}
export default CameraControls;
