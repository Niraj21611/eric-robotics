'use client';

import * as React from 'react';
import { Sidebar } from '../components/sidebar/sidebar';
import { TopStatusBar } from '../components/layout/top-status-bar';
import { DashboardLayout } from '../components/layout/dashboard-layout';
import { CameraPanel } from '../components/camera/camera-panel';
import { StatusPanel } from '../components/status/status-panel';
import { FloatingControls } from '../components/controls/floating-controls';
import { KeyboardHelp } from '../components/controls/keyboard-help';
import {
  DashboardProvider,
  useDashboardState,
} from '../hooks/use-dashboard-state';
import {
  PointCloudConfig,
  PointCloudStats,
  DiagnosticAlert,
} from '../types';
import { DEFAULT_POINT_CLOUD_CONFIG } from '../constants/pointcloud';
import { ErrorBoundary } from '../components/common/error-boundary';
import {
  useBattery,
  useSignalStrength,
  useSystemHealth,
  useKeyboardMovement,
} from '../hooks';

function DashboardDeck() {
  // Activate background simulations and steering hooks
  useBattery();
  useSignalStrength();
  useSystemHealth();
  useKeyboardMovement();

  const [currentTab, setCurrentTab] = React.useState('dashboard');

  const {
    mode,
    battery,
    signalStrength,
    systemStatus,
    failsafeStatus,
    missionStatus,
    missionTime,
    emergencyStop,
    currentMovement,
    setMode,
    setMissionStatus,
  } = useDashboardState();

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

  // Mock diagnostics list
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

  const handleScaleChange = () => {};

  return (
    <DashboardLayout
      sidebar={
        <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
      }
      topStatusBar={<TopStatusBar />}
      floatingControls={
        currentTab === 'dashboard' ||
        currentTab === 'pointcloud' ||
        currentTab === 'camera' ? (
          <FloatingControls
            controlState={{
              inputDevice: mode === 'MANUAL' ? 'keyboard' : 'none',
              maxLinearSpeed: 1.0,
              maxAngularSpeed: 0.75,
              linearSpeedScale: 0.5,
              angularSpeedScale: 0.5,
              isEmergencyStopped: emergencyStop,
            }}
            onScaleChange={handleScaleChange}
            onModeChange={(newMode) =>
              setMode(newMode === 'autonomous' ? 'AUTO' : 'MANUAL')
            }
            missionStatus={
              missionStatus.toLowerCase() as 'idle' | 'running' | 'paused'
            }
            onMissionClick={() =>
              setMissionStatus(missionStatus === 'IDLE' ? 'RUNNING' : 'IDLE')
            }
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
              telemetry={{
                connectionStatus: 'connected',
                mode: mode.toLowerCase() as any,
                battery: {
                  ...battery,
                  temperature: 28,
                },
                movement: {
                  linearVelocity: currentMovement.linear,
                  angularVelocity: currentMovement.angular,
                  position: { x: 0, y: 0, z: 0 },
                  orientation: { roll: 0, pitch: 0, yaw: 0 },
                },
                system: {
                  cpuUsage: 14.5,
                  ramUsage: 38.2,
                  diskUsage: 22.1,
                  temperature: 35.8,
                  uptime: 3600,
                },
                joints: [
                  {
                    name: 'base_yaw',
                    angle: 0.0,
                    temperature: 28.4,
                    load: 0.05,
                  },
                  {
                    name: 'shoulder_pitch',
                    angle: 15.0,
                    temperature: 29.1,
                    load: 0.12,
                  },
                  {
                    name: 'elbow_pitch',
                    angle: -45.0,
                    temperature: 31.0,
                    load: 0.18,
                  },
                ],
                ping: signalStrength.pingMs,
              }}
              logs={logs}
              onClearLogs={handleClearLogs}
            />
          </div>
        )}

        {currentTab === 'map' && (
          <div className="flex-1 flex flex-col min-h-0 bg-zinc-950 p-6 rounded-xl border border-zinc-900 justify-center items-center text-zinc-550 text-xs font-mono uppercase tracking-widest">
            Spatial Navigation Maps Panel
          </div>
        )}

        {currentTab === 'camera' && (
          <div className="flex-1 flex flex-col min-h-0">
            <CameraPanel
              pcConfig={pcConfig}
              pcStatsUpdate={setPcStats}
              className="flex-1"
            />
          </div>
        )}

        {currentTab === 'analytics' && (
          <div className="flex-1 flex flex-col min-h-0 bg-zinc-950 p-6 rounded-xl border border-zinc-900 justify-center items-center text-zinc-550 text-xs font-mono uppercase tracking-widest">
            Telemetry Diagnostics & Performance Charts
          </div>
        )}

        {currentTab === 'settings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl min-h-0">
            <FloatingControls
              controlState={{
                inputDevice: mode === 'MANUAL' ? 'keyboard' : 'none',
                maxLinearSpeed: 1.0,
                maxAngularSpeed: 0.75,
                linearSpeedScale: 0.5,
                angularSpeedScale: 0.5,
                isEmergencyStopped: emergencyStop,
              }}
              onScaleChange={handleScaleChange}
              onModeChange={(newMode) =>
                setMode(newMode === 'autonomous' ? 'AUTO' : 'MANUAL')
              }
              missionStatus={
                missionStatus.toLowerCase() as 'idle' | 'running' | 'paused'
              }
              onMissionClick={() =>
                setMissionStatus(missionStatus === 'IDLE' ? 'RUNNING' : 'IDLE')
              }
            />
            <KeyboardHelp />
          </div>
        )}

        {currentTab === 'profile' && (
          <div className="flex-1 flex flex-col min-h-0 bg-zinc-950 p-6 rounded-xl border border-zinc-900 justify-center items-center text-zinc-550 text-xs font-mono uppercase tracking-widest">
            Operator Access Rights & Profile Config
          </div>
        )}
      </ErrorBoundary>
    </DashboardLayout>
  );
}

export default function Home() {
  return (
    <DashboardProvider>
      <DashboardDeck />
    </DashboardProvider>
  );
}
