'use client';

import * as React from 'react';
import { DashboardShell } from '../components/layout/dashboard-shell';
import { StatusPanel } from '../components/status/status-panel';
import { StreamGrid } from '../components/camera/stream-grid';
import { CanvasWrapper } from '../components/point-cloud/canvas-wrapper';
import { PointCloudControls } from '../components/point-cloud/point-cloud-controls';
import { ControlPad } from '../components/controls/control-pad';
import { KeyboardHelp } from '../components/controls/keyboard-help';
import { useRobotTelemetry } from '../hooks/use-robot-telemetry';
import { PointCloudConfig, PointCloudStats, DiagnosticAlert, ControlState } from '../types';
import { DEFAULT_POINT_CLOUD_CONFIG, DEFAULT_CONTROL_STATE } from '../constants';
import { ErrorBoundary } from '../components/common/error-boundary';

export default function Home() {
  const [currentTab, setCurrentTab] = React.useState('dashboard');
  const { telemetry } = useRobotTelemetry();

  // Point cloud configuration state
  const [pcConfig, setPcConfig] = React.useState<PointCloudConfig>(
    DEFAULT_POINT_CLOUD_CONFIG
  );
  const [pcStats, setPcStats] = React.useState<PointCloudStats>({
    pointsCount: 0,
    loadingTime: 0,
    loadingProgress: 0,
    renderFps: 60,
  });

  // Controls state
  const [controlState, setControlState] = React.useState<ControlState>({
    ...DEFAULT_CONTROL_STATE,
    inputDevice: 'keyboard',
  });

  // Mock list of logs to show diagnostic capability
  const [logs, setLogs] = React.useState<DiagnosticAlert[]>([
    {
      id: '1',
      timestamp: new Date(Date.now() - 60000).toISOString(),
      level: 'info',
      component: 'system',
      message: 'Insight.IO Control Deck initialized successfully.',
      code: 0,
      resolved: false,
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 30000).toISOString(),
      level: 'warn',
      component: 'lidar',
      message: 'LiDAR range warnings: high noise detected on horizontal scan.',
      code: 104,
      resolved: false,
    },
  ]);

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <DashboardShell currentTab={currentTab} onTabChange={setCurrentTab}>
      <ErrorBoundary name="Tab Panel Boundary">
        {currentTab === 'dashboard' && (
          <StatusPanel
            telemetry={telemetry}
            logs={logs}
            onClearLogs={handleClearLogs}
          />
        )}

        {currentTab === 'cameras' && (
          <div className="flex-1 flex flex-col min-h-0">
            <StreamGrid />
          </div>
        )}

        {currentTab === 'pointcloud' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
            <div className="lg:col-span-3 h-full flex flex-col min-h-[400px]">
              <CanvasWrapper
                config={pcConfig}
                pcdUrl="/pcd/warehouse.pcd"
                onStatsUpdate={setPcStats}
              />
            </div>
            <div className="lg:col-span-1 space-y-4">
              <PointCloudControls
                config={pcConfig}
                onChange={setPcConfig}
                pointsCount={pcStats.pointsCount}
                loadingProgress={pcStats.loadingProgress}
              />
              <KeyboardHelp />
            </div>
          </div>
        )}

        {currentTab === 'diagnostics' && (
          <div className="flex-1 flex flex-col space-y-4 min-h-0">
            <StatusPanel
              telemetry={telemetry}
              logs={logs}
              onClearLogs={handleClearLogs}
            />
          </div>
        )}

        {currentTab === 'settings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <ControlPad
              controlState={controlState}
              onScaleChange={(type, val) =>
                setControlState((prev) => ({
                  ...prev,
                  [`${type}SpeedScale`]: val,
                }))
              }
            />
            <KeyboardHelp />
          </div>
        )}
      </ErrorBoundary>
    </DashboardShell>
  );
}
