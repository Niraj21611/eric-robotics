'use client';

import * as React from 'react';
import { ModeToggle } from './mode-toggle';
import { MissionButton } from './mission-button';
import { MovementController } from './movement-controller';
import { ControlState } from '../../types/controls';
import { RobotOperationMode } from '../../types/robot';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { cn } from '../../lib/utils';

interface FloatingControlsProps {
  controlState: ControlState;
  onScaleChange?: (type: 'linear' | 'angular', scale: number) => void;
  onModeChange?: (mode: RobotOperationMode) => void;
  missionStatus: 'idle' | 'running' | 'paused';
  onMissionClick?: () => void;
  className?: string;
}

export function FloatingControls({
  controlState,
  onScaleChange,
  onModeChange,
  missionStatus,
  onMissionClick,
  className,
}: FloatingControlsProps) {
  return (
    <div
      className={cn(
        'flex flex-col space-y-3 p-4 bg-zinc-950/90 border border-zinc-900 rounded-xl shadow-2xl backdrop-blur-md select-none',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-zinc-900/60 pb-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-300">
          Robot Controls
        </span>
        <ModeToggle mode={controlState.inputDevice === 'none' ? 'autonomous' : 'manual'} onModeChange={onModeChange} />
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
        <div className="flex-1 space-y-3">
          <div className="flex justify-between items-center bg-zinc-900/50 p-2 rounded-lg border border-zinc-850">
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
              Autonomous
            </span>
            <MissionButton status={missionStatus} onClick={onMissionClick} />
          </div>
          <MovementController
            controlState={controlState}
            onScaleChange={onScaleChange}
          />
        </div>
      </div>
    </div>
  );
}
export default FloatingControls;
