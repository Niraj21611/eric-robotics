'use client';

import * as React from 'react';
import { useDashboardState } from './use-dashboard-state';
import { toast } from 'sonner';

export function useSignalStrength() {
  const { setSignalStrength, emergencyStop } = useDashboardState();

  React.useEffect(() => {
    if (emergencyStop) return;

    const strengths: ('strong' | 'medium' | 'weak')[] = [
      'strong',
      'medium',
      'weak',
    ];

    const interval = setInterval(() => {
      const randomStrength =
        strengths[Math.floor(Math.random() * strengths.length)];
      let pingMs = 12;
      if (randomStrength === 'medium') {
        pingMs = Math.floor(Math.random() * 35) + 65;
      } else if (randomStrength === 'weak') {
        pingMs = Math.floor(Math.random() * 90) + 160;
      }

      setSignalStrength({ strength: randomStrength, pingMs });

      toast.info(`Signal Shift`, {
        description: `RSSI latency toggled to ${pingMs}ms (${randomStrength.toUpperCase()})`,
      });
    }, 20000);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [setSignalStrength, emergencyStop]);
}
export default useSignalStrength;
