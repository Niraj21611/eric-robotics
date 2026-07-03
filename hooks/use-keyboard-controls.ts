'use client';

import { useHotkeys } from 'react-hotkeys-hook';
import { VelocityCommand } from '../types';

interface KeyboardControlsOptions {
  onVelocityChange?: (cmd: VelocityCommand) => void;
  onEmergencyStop?: () => void;
  onResetEstop?: () => void;
  linearStep?: number;
  angularStep?: number;
}

export function useKeyboardControls({
  onVelocityChange,
  onEmergencyStop,
  onResetEstop,
  linearStep = 0.2,
  angularStep = 0.15,
}: KeyboardControlsOptions = {}) {
  // WASD controls for velocity
  useHotkeys('w', () => {
    onVelocityChange?.({ linear: linearStep, angular: 0 });
  }, { keydown: true });

  useHotkeys('s', () => {
    onVelocityChange?.({ linear: -linearStep, angular: 0 });
  }, { keydown: true });

  useHotkeys('a', () => {
    onVelocityChange?.({ linear: 0, angular: angularStep });
  }, { keydown: true });

  useHotkeys('d', () => {
    onVelocityChange?.({ linear: 0, angular: -angularStep });
  }, { keydown: true });

  // Space for immediate emergency stop
  useHotkeys('space', (e) => {
    e.preventDefault();
    onEmergencyStop?.();
  }, { keydown: true });

  // Escape to reset/clear E-stop
  useHotkeys('escape', () => {
    onResetEstop?.();
  }, { keydown: true });
}
