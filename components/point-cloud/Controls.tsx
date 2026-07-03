'use client';

import * as React from 'react';
import { Camera, RotateCcw } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const MotionButton = motion(Button);

interface ControlsProps {
  onResetCamera: () => void;
  onFitScene: () => void;
  className?: string;
}

export function Controls({
  onResetCamera,
  onFitScene,
  className,
}: ControlsProps) {
  return (
    <div
      className={cn(
        'flex items-center space-x-2 bg-zinc-950/95 backdrop-blur-md border border-zinc-800/80 rounded-lg p-1.5 shadow-lg select-none pointer-events-auto',
        className
      )}
    >
      {/* Reset view controls */}
      <MotionButton
        variant="ghost"
        size="sm"
        onClick={onResetCamera}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Reset Point Cloud Camera position"
        className="flex items-center space-x-1.5 h-7 font-mono text-[9px] hover:bg-zinc-900/60 text-zinc-300 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer outline-none uppercase tracking-wider"
      >
        <RotateCcw className="w-3 h-3 text-zinc-400" />
        <span>Reset Camera</span>
      </MotionButton>

      <div className="h-3 w-px bg-zinc-850" />

      {/* Auto center fit scene control */}
      <MotionButton
        variant="ghost"
        size="sm"
        onClick={onFitScene}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Fit Point Cloud scene boundaries"
        className="flex items-center space-x-1.5 h-7 font-mono text-[9px] hover:bg-zinc-900/60 text-zinc-300 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer outline-none uppercase tracking-wider"
      >
        <Camera className="w-3 h-3 text-zinc-400" />
        <span>Fit Scene</span>
      </MotionButton>
    </div>
  );
}
export default Controls;
