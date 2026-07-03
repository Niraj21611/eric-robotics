'use client';

import { useState, useEffect } from 'react';
import { RobotTelemetry, RobotOperationMode } from '../types';
import { DEFAULT_TELEMETRY } from '../constants';

export function useRobotTelemetry() {
  const [telemetry, setTelemetry] = useState<RobotTelemetry>(DEFAULT_TELEMETRY);

  // Simulation effect setup (architecture-only, will be replaced with real data/web sockets later)
  useEffect(() => {
    // In production, subscribe to telemetry WebSocket / ROS bridge here.
    setTelemetry((prev) => ({
      ...prev,
      connectionStatus: 'connected',
    }));
  }, []);

  const setOperationMode = (mode: RobotOperationMode) => {
    setTelemetry((prev) => ({
      ...prev,
      mode,
    }));
  };

  const triggerEmergencyStop = () => {
    setTelemetry((prev) => ({
      ...prev,
      mode: 'estop',
      movement: {
        ...prev.movement,
        linearVelocity: 0,
        angularVelocity: 0,
      },
    }));
  };

  const resetEmergencyStop = () => {
    setTelemetry((prev) => ({
      ...prev,
      mode: 'manual',
    }));
  };

  return {
    telemetry,
    setOperationMode,
    triggerEmergencyStop,
    resetEmergencyStop,
  };
}
