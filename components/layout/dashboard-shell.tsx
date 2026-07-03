'use client';

import * as React from 'react';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from './header';
import { useRobotTelemetry } from '../../hooks/use-robot-telemetry';

interface DashboardShellProps {
  children: React.ReactNode;
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export function DashboardShell({
  children,
  currentTab,
  onTabChange,
}: DashboardShellProps) {
  const { telemetry, triggerEmergencyStop } = useRobotTelemetry();

  // Helper map for clean dashboard tab names
  const tabTitles: Record<string, string> = {
    dashboard: 'System Overview Dashboard',
    cameras: 'Multi-Sensor Camera Feeds',
    pointcloud: '3D LiDAR PCD Viewer',
    diagnostics: 'Diagnostics Console Logs',
    settings: 'Robot Config & Control Tuning',
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-150 font-sans antialiased">
      <Sidebar currentTab={currentTab} onTabChange={onTabChange} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative">
        <Header
          title={tabTitles[currentTab] || 'Insight.IO Control Deck'}
          connectionStatus={telemetry.connectionStatus}
          mode={telemetry.mode}
          ping={telemetry.ping}
          activeAlertsCount={1} // static setup indicator representing setup phase alerts
          onEmergencyStop={triggerEmergencyStop}
          isEmergencyStopped={telemetry.mode === 'estop'}
        />

        <main className="flex-1 overflow-auto bg-zinc-950 p-6 relative">
          <div className="max-w-7xl mx-auto h-full flex flex-col">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
export default DashboardShell;
