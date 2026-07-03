'use client';

import * as React from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { IconButton } from '../ui/icon-button';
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
        'flex items-center justify-between bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 rounded-lg p-1.5 shadow-lg select-none',
        className
      )}
    >
      <div className="flex items-center space-x-1.5">
        {/* Play/Pause Button */}
        <IconButton
          icon={
            isPlaying ? (
              <Pause className="w-4 h-4 text-zinc-400 group-hover/tooltip:text-zinc-100" />
            ) : (
              <Play className="w-4 h-4 text-zinc-400 group-hover/tooltip:text-zinc-100 fill-zinc-400" />
            )
          }
          onClick={onPlayToggle}
          label={isPlaying ? 'Pause Feed' : 'Play Feed'}
          className="border-transparent bg-transparent hover:bg-zinc-900/60"
        />

        {/* Mute/Unmute Button */}
        <IconButton
          icon={
            isMuted ? (
              <VolumeX className="w-4 h-4 text-zinc-400 group-hover/tooltip:text-zinc-100" />
            ) : (
              <Volume2 className="w-4 h-4 text-zinc-400 group-hover/tooltip:text-zinc-100" />
            )
          }
          onClick={onMuteToggle}
          label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          className="border-transparent bg-transparent hover:bg-zinc-900/60"
        />
      </div>

      <div className="flex items-center space-x-1.5">
        {/* Fullscreen Button */}
        <IconButton
          icon={
            isFullscreen ? (
              <Minimize className="w-4 h-4 text-zinc-400 group-hover/tooltip:text-zinc-100" />
            ) : (
              <Maximize className="w-4 h-4 text-zinc-400 group-hover/tooltip:text-zinc-100" />
            )
          }
          onClick={onFullscreenToggle}
          label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className="border-transparent bg-transparent hover:bg-zinc-900/60"
        />
      </div>
    </div>
  );
}
export default CameraControls;
