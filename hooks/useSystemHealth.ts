'use client';

import * as React from 'react';
import { useDashboardState } from './use-dashboard-state';
import { toast } from 'sonner';

export function useSystemHealth() {
  const { setSystemStatus, emergencyStop } = useDashboardState();

  React.useEffect(() => {
    if (emergencyStop) return;

    const healths: ('HEALTHY' | 'WARNING' | 'ERROR')[] = [
      'HEALTHY',
      'WARNING',
      'HEALTHY',
    ];

    const interval = setInterval(() => {
      const nextHealth = healths[Math.floor(Math.random() * healths.length)];
      setSystemStatus(nextHealth);

      if (nextHealth === 'WARNING') {
        toast.warning('Actuator Diagnostics', {
          description: 'High thermal load detected on joint: elbow_pitch.',
        });
      } else if (nextHealth === 'ERROR') {
        toast.error('System Offline Warning', {
          description: 'Telemetry frame drop detected on sensor feed lidar.',
        });
      } else {
        toast.success('System Normal', {
          description: 'All motor drivers and telemetry nodes returned online.',
        });
      }
    }, 45000);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [setSystemStatus, emergencyStop]);
}
export default useSystemHealth;
