'use client';

import * as React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Shield } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { useDashboardState } from '../../hooks/use-dashboard-state';
import { ControlState } from '../../types/controls';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const MotionButton = motion(Button);

interface MovementControllerProps {
  controlState: ControlState;
  onCommandSend?: (linear: number, angular: number) => void;
  onScaleChange?: (type: 'linear' | 'angular', scale: number) => void;
  className?: string;
}

export function MovementController({
  controlState,
  onCommandSend,
  onScaleChange,
  className,
}: MovementControllerProps) {
  const { currentMovement } = useDashboardState();

  const triggerMovement = (linear: number, angular: number) => {
    if (controlState.isEmergencyStopped) return;
    const scaledLinear =
      linear * controlState.maxLinearSpeed * controlState.linearSpeedScale;
    const scaledAngular =
      angular * controlState.maxAngularSpeed * controlState.angularSpeedScale;
    onCommandSend?.(scaledLinear, scaledAngular);
  };

  let directionText = 'Idle';
  if (currentMovement.linear > 0) {
    directionText = 'Forward';
  } else if (currentMovement.linear < 0) {
    directionText = 'Backward';
  } else if (currentMovement.angular > 0) {
    directionText = 'Left';
  } else if (currentMovement.angular < 0) {
    directionText = 'Right';
  }

  return (
    <Card
      className={cn(
        'border-zinc-850 bg-zinc-950/85 shadow-lg select-none',
        className
      )}
    >
      <CardHeader className="py-2.5 px-4 border-b border-zinc-900/80 flex flex-row justify-between items-center space-y-0">
        <CardTitle className="text-[10px] uppercase font-mono tracking-widest text-zinc-350 font-bold">
          Steering: {directionText}
        </CardTitle>
        <span className="text-[8px] font-mono uppercase bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-450">
          Source: {controlState.inputDevice}
        </span>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {/* Onscreen Steering Controls */}
        <div className="flex flex-col items-center py-1">
          <MotionButton
            variant="outline"
            size="icon"
            disabled={controlState.isEmergencyStopped}
            onMouseDown={() => triggerMovement(1, 0)}
            onMouseUp={() => triggerMovement(0, 0)}
            onMouseLeave={() => triggerMovement(0, 0)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="w-9 h-9 mb-1 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
          >
            <ArrowUp className="w-4 h-4 text-zinc-300" />
          </MotionButton>

          <div className="flex space-x-1">
            <MotionButton
              variant="outline"
              size="icon"
              disabled={controlState.isEmergencyStopped}
              onMouseDown={() => triggerMovement(0, 1)}
              onMouseUp={() => triggerMovement(0, 0)}
              onMouseLeave={() => triggerMovement(0, 0)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="w-9 h-9 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
            >
              <ArrowLeft className="w-4 h-4 text-zinc-300" />
            </MotionButton>

            <div className="w-9 h-9 flex items-center justify-center border border-zinc-850 rounded bg-zinc-900 text-zinc-550 font-mono text-[9px] uppercase">
              {controlState.isEmergencyStopped ? (
                <Shield className="w-4 h-4 text-red-500 animate-pulse" />
              ) : (
                'WASD'
              )}
            </div>

            <MotionButton
              variant="outline"
              size="icon"
              disabled={controlState.isEmergencyStopped}
              onMouseDown={() => triggerMovement(0, -1)}
              onMouseUp={() => triggerMovement(0, 0)}
              onMouseLeave={() => triggerMovement(0, 0)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="w-9 h-9 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
            >
              <ArrowRight className="w-4 h-4 text-zinc-300" />
            </MotionButton>
          </div>

          <MotionButton
            variant="outline"
            size="icon"
            disabled={controlState.isEmergencyStopped}
            onMouseDown={() => triggerMovement(-1, 0)}
            onMouseUp={() => triggerMovement(0, 0)}
            onMouseLeave={() => triggerMovement(0, 0)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="w-9 h-9 mt-1 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
          >
            <ArrowDown className="w-4 h-4 text-zinc-300" />
          </MotionButton>
        </div>

        {/* Speed Adjustment Sliders */}
        <div className="space-y-3 pt-2 border-t border-zinc-900/80">
          <div className="space-y-1">
            <div className="flex justify-between text-[8px] font-mono text-zinc-500">
              <span>Linear Speed Cap:</span>
              <span className="text-zinc-350 font-semibold font-mono">
                {(controlState.linearSpeedScale * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={controlState.linearSpeedScale}
              onChange={(e) =>
                onScaleChange?.('linear', parseFloat(e.target.value))
              }
              disabled={controlState.isEmergencyStopped}
              className="w-full accent-blue-500 bg-zinc-900 h-1 rounded cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[8px] font-mono text-zinc-500">
              <span>Angular Speed Cap:</span>
              <span className="text-zinc-350 font-semibold font-mono">
                {(controlState.angularSpeedScale * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={controlState.angularSpeedScale}
              onChange={(e) =>
                onScaleChange?.('angular', parseFloat(e.target.value))
              }
              disabled={controlState.isEmergencyStopped}
              className="w-full accent-blue-500 bg-zinc-900 h-1 rounded cursor-pointer"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
export default MovementController;
