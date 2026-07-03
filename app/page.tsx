'use client';

import * as React from 'react';
import { Sidebar } from '../components/sidebar/sidebar';
import { TopStatusBar } from '../components/layout/top-status-bar';
import { DashboardLayout } from '../components/layout/dashboard-layout';
import { CameraPanel } from '../components/camera/camera-panel';
import { StatusPanel } from '../components/status/status-panel';
import { FloatingControls } from '../components/controls/floating-controls';
import { KeyboardHelp } from '../components/controls/keyboard-help';
import { useRobotTelemetry } from '../hooks/use-robot-telemetry';
import { PointCloudConfig, PointCloudStats, DiagnosticAlert, ControlState } from '../types';
import { DEFAULT_POINT_CLOUD_CONFIG, DEFAULT_CONTROL_STATE } from '../constants';
import { ErrorBoundary } from '../components/common/error-boundary';

export default function Home() {
  const [currentTab, setCurrentTab] = React.useState('dashboard');
  const { telemetry, triggerEmergencyStop } = useRobotTelemetry();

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

  const handleScaleChange = (type: 'linear' | 'angular', scale: number) => {
    setControlState((prev) => ({
      ...prev,
      [`${type}SpeedScale`]: scale,
    }));
  };

  const activeAlertsCount = logs.filter((log) => log.level === 'error' || log.level === 'critical').length;

  return (
    <DashboardLayout
      sidebar={
        <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
      }
      topStatusBar={
        <TopStatusBar
          telemetry={telemetry}
          activeAlertsCount={activeAlertsCount}
          onEmergencyStop={triggerEmergencyStop}
          isEmergencyStopped={telemetry.mode === 'estop'}
        />
      }
      floatingControls={
        currentTab === 'dashboard' || currentTab === 'pointcloud' ? (
          <FloatingControls
            controlState={{
              ...controlState,
              isEmergencyStopped: telemetry.mode === 'estop',
            }}
            onScaleChange={handleScaleChange}
            missionStatus="idle"
          />
        ) : undefined
      }
    >
      <ErrorBoundary name="Main Panel Boundary">
        {currentTab === 'dashboard' && (
          <div className="flex-1 flex flex-col space-y-6 min-h-0">
            <CameraPanel
              pcConfig={pcConfig}
              pcStatsUpdate={setPcStats}
              className="flex-1 min-h-[360px]"
            />
            <StatusPanel
              telemetry={telemetry}
              logs={logs}
              onClearLogs={handleClearLogs}
            />
          </div>
        )}

        {currentTab === 'cameras' && (
          <div className="flex-1 flex flex-col min-h-0">
            <CameraPanel
              pcConfig={pcConfig}
              pcStatsUpdate={setPcStats}
              className="flex-1"
            />
          </div>
        )}

        {currentTab === 'pointcloud' && (
          <div className="flex-1 flex flex-col min-h-0">
            <CameraPanel
              pcConfig={pcConfig}
              pcStatsUpdate={setPcStats}
              className="flex-1"
            />
          </div>
        )}

        {currentTab === 'diagnostics' && (
          <div className="flex-1 flex flex-col min-h-0">
            <StatusPanel
              telemetry={telemetry}
              logs={logs}
              onClearLogs={handleClearLogs}
            />
          </div>
        )}

        {currentTab === 'settings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl min-h-0">
            <FloatingControls
              controlState={{
                ...controlState,
                isEmergencyStopped: telemetry.mode === 'estop',
              }}
              onScaleChange={handleScaleChange}
              missionStatus="idle"
            />
            <KeyboardHelp />
          </div>
        )}
      </ErrorBoundary>
    </DashboardLayout>
  );
}
