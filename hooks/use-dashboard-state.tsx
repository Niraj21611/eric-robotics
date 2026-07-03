'use client';

import * as React from 'react';

export type DashboardMode = 'AUTO' | 'MANUAL';
export type SystemHealthStatus = 'HEALTHY' | 'WARNING' | 'ERROR';
export type FailsafeStatus = 'NORMAL' | 'TRIGGERED';
export type MissionStatus = 'IDLE' | 'RUNNING' | 'PAUSED';

export interface BatteryState {
  level: number;
  voltage: number;
  current: number;
  health: number;
  isCharging: boolean;
}

export interface SignalState {
  pingMs: number;
  strength: 'strong' | 'medium' | 'weak' | 'none';
}

export interface MovementState {
  linear: number;
  angular: number;
}

interface DashboardState {
  mode: DashboardMode;
  battery: BatteryState;
  signalStrength: SignalState;
  systemStatus: SystemHealthStatus;
  failsafeStatus: FailsafeStatus;
  missionStatus: MissionStatus;
  missionTime: number;
  emergencyStop: boolean;
  currentMovement: MovementState;
  cameraMode: 'HD' | 'LIDAR';
}

interface DashboardContextType extends DashboardState {
  setMode: (mode: DashboardMode) => void;
  setMissionStatus: (status: MissionStatus) => void;
  setCameraMode: (mode: 'HD' | 'LIDAR') => void;
  setMovement: (linear: number, angular: number) => void;
  toggleEmergencyStop: () => void;
  resetMissionTimer: () => void;
}

const DashboardContext = React.createContext<DashboardContextType | undefined>(
  undefined
);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<DashboardState>({
    mode: 'AUTO',
    battery: {
      level: 100,
      voltage: 24.8,
      current: 0.0,
      health: 100,
      isCharging: false,
    },
    signalStrength: {
      pingMs: 15,
      strength: 'strong',
    },
    systemStatus: 'HEALTHY',
    failsafeStatus: 'NORMAL',
    missionStatus: 'IDLE',
    missionTime: 0,
    emergencyStop: false,
    currentMovement: { linear: 0, angular: 0 },
    cameraMode: 'HD',
  });

  // Timer effect for autonomous mission executions
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state.missionStatus === 'RUNNING') {
      interval = setInterval(() => {
        setState((prev) => ({ ...prev, missionTime: prev.missionTime + 1 }));
      }, 1000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [state.missionStatus]);

  const setMode = (mode: DashboardMode) => {
    setState((prev) => ({ ...prev, mode }));
  };

  const setMissionStatus = (missionStatus: MissionStatus) => {
    setState((prev) => ({ ...prev, missionStatus }));
  };

  const setCameraMode = (cameraMode: 'HD' | 'LIDAR') => {
    setState((prev) => ({ ...prev, cameraMode }));
  };

  const setMovement = (linear: number, angular: number) => {
    setState((prev) => ({ ...prev, currentMovement: { linear, angular } }));
  };

  const toggleEmergencyStop = () => {
    setState((prev) => {
      const newEstop = !prev.emergencyStop;
      return {
        ...prev,
        emergencyStop: newEstop,
        mode: newEstop ? 'MANUAL' : prev.mode,
        failsafeStatus: newEstop ? 'TRIGGERED' : 'NORMAL',
        missionStatus: newEstop ? 'IDLE' : prev.missionStatus,
        currentMovement: newEstop
          ? { linear: 0, angular: 0 }
          : prev.currentMovement,
      };
    });
  };

  const resetMissionTimer = () => {
    setState((prev) => ({ ...prev, missionTime: 0 }));
  };

  return (
    <DashboardContext.Provider
      value={{
        ...state,
        setMode,
        setMissionStatus,
        setCameraMode,
        setMovement,
        toggleEmergencyStop,
        resetMissionTimer,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboardState() {
  const context = React.useContext(DashboardContext);
  if (!context) {
    throw new Error(
      'useDashboardState must be used within a DashboardProvider'
    );
  }
  return context;
}
export default DashboardProvider;
