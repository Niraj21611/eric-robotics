'use client';

import * as React from 'react';
import { useDashboardState } from './use-dashboard-state';

export function useBattery() {
  const { battery, setBattery, emergencyStop } = useDashboardState();

  React.useEffect(() => {
    if (emergencyStop || battery.level <= 0) return;

    const interval = setInterval(() => {
      setBattery((prev) => {
        const nextLevel = Math.max(0, prev.level - 1);
        const nextVoltage = Math.max(
          0,
          parseFloat((prev.voltage - 0.025).toFixed(3))
        );
        return {
          level: nextLevel,
          voltage: nextLevel === 0 ? 0 : nextVoltage,
          isCharging: false,
        };
      });
    }, 5000);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [battery.level, emergencyStop, setBattery]);
}
export default useBattery;
