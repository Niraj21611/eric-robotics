'use client';

import * as React from 'react';
import { Play, Pause, Camera } from 'lucide-react';
import { Button } from '../ui/button';
import { CameraResolution } from '../../types';
import { toast } from '../ui/toast';

interface CameraControlsProps {
  isPlaying: boolean;
  onPlayToggle: () => void;
  resolution: CameraResolution;
  onResolutionChange: (res: CameraResolution) => void;
}

export function CameraControls({
  isPlaying,
  onPlayToggle,
  resolution,
  onResolutionChange,
}: CameraControlsProps) {
  const handleSnapshot = () => {
    toast.success('Snapshot captured successfully', {
      description: `Saved resolution: ${resolution}`,
    });
  };

  const resolutions: CameraResolution[] = ['480p', '720p', '1080p'];

  return (
    <div className="flex items-center justify-between bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 rounded-lg p-2 shadow-lg select-none">
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onPlayToggle}
          className="h-8 w-8 text-zinc-300 hover:text-white cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-zinc-400 group-hover:text-zinc-100" />
          ) : (
            <Play className="w-4 h-4 text-zinc-400 group-hover:text-zinc-100" />
          )}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleSnapshot}
          className="h-8 w-8 text-zinc-300 hover:text-white cursor-pointer"
        >
          <Camera className="w-4 h-4 text-zinc-400 group-hover:text-zinc-100" />
        </Button>
      </div>

      <div className="flex items-center space-x-1.5">
        <span className="text-[9px] font-mono text-zinc-500 uppercase mr-1">
          Res:
        </span>
        {resolutions.map((res) => (
          <button
            key={res}
            onClick={() => onResolutionChange(res)}
            className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded cursor-pointer transition-all border ${
              resolution === res
                ? 'bg-blue-600/20 text-blue-400 border-blue-500/30'
                : 'text-zinc-500 hover:text-zinc-300 border-transparent hover:bg-zinc-900/50'
            }`}
          >
            {res}
          </button>
        ))}
      </div>
    </div>
  );
}
export default CameraControls;
