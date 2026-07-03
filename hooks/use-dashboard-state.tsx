'use client';

import * as React from 'react';
import { toast } from 'sonner';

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
  setBattery: (
    updater:
      | Partial<BatteryState>
      | ((prev: BatteryState) => Partial<BatteryState>)
  ) => void;
  setSignalStrength: (
    updater:
      | Partial<SignalState>
      | ((prev: SignalState) => Partial<SignalState>)
  ) => void;
  setSystemStatus: (status: SystemHealthStatus) => void;
  setFailsafeStatus: (status: FailsafeStatus) => void;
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

  const setMode = React.useCallback((mode: DashboardMode) => {
    setState((prev) => {
      if (prev.emergencyStop) {
        toast.error('E-Stop Active', {
          description: 'Cannot toggle mode while emergency stop is active.',
        });
        return prev;
      }
      if (prev.mode !== mode) {
        toast.success(`Mode Changed`, {
          description: `Operating mode set to ${mode}`,
        });
      }
      return { ...prev, mode };
    });
  }, []);

  const setMissionStatus = React.useCallback((missionStatus: MissionStatus) => {
    setState((prev) => {
      if (prev.emergencyStop) {
        toast.error('E-Stop Active', {
          description: 'Cannot launch mission while emergency stop is active.',
        });
        return prev;
      }
      if (prev.missionStatus !== missionStatus) {
        if (missionStatus === 'RUNNING') {
          toast.success('Mission Started', {
            description: 'Autonomous waypoint flight plan is executing.',
          });
        } else if (missionStatus === 'IDLE') {
          toast.info('Mission Terminated', {
            description: 'Autonomous navigation reset to idle.',
          });
        }
      }
      return { ...prev, missionStatus };
    });
  }, []);

  const setCameraMode = React.useCallback((cameraMode: 'HD' | 'LIDAR') => {
    setState((prev) => ({ ...prev, cameraMode }));
  }, []);

  const setMovement = React.useCallback((linear: number, angular: number) => {
    setState((prev) => {
      if (prev.emergencyStop) {
        return prev;
      }
      return { ...prev, currentMovement: { linear, angular } };
    });
  }, []);

  const toggleEmergencyStop = React.useCallback(() => {
    setState((prev) => {
      const newEstop = !prev.emergencyStop;
      if (newEstop) {
        toast.error('Emergency Stop Activated', {
          description: 'All system controllers locked. Motor drivers disabled.',
        });
      } else {
        toast.success('Emergency Stop Cleared', {
          description: 'System locks released. Teleoperation ready.',
        });
      }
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
  }, []);

  const resetMissionTimer = React.useCallback(() => {
    setState((prev) => ({ ...prev, missionTime: 0 }));
  }, []);

  const setBattery = React.useCallback(
    (
      updater:
        | Partial<BatteryState>
        | ((prev: BatteryState) => Partial<BatteryState>)
    ) => {
      setState((prev) => {
        const nextVal =
          typeof updater === 'function' ? updater(prev.battery) : updater;
        return {
          ...prev,
          battery: { ...prev.battery, ...nextVal },
        };
      });
    },
    []
  );

  const setSignalStrength = React.useCallback(
    (
      updater:
        | Partial<SignalState>
        | ((prev: SignalState) => Partial<SignalState>)
    ) => {
      setState((prev) => {
        const nextVal =
          typeof updater === 'function' ? updater(prev.signalStrength) : updater;
        return {
          ...prev,
          signalStrength: { ...prev.signalStrength, ...nextVal },
        };
      });
    },
    []
  );

  const setSystemStatus = React.useCallback((systemStatus: SystemHealthStatus) => {
    setState((prev) => ({ ...prev, systemStatus }));
  }, []);

  const setFailsafeStatus = React.useCallback((failsafeStatus: FailsafeStatus) => {
    setState((prev) => ({ ...prev, failsafeStatus }));
  }, []);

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
        setBattery,
        setSignalStrength,
        setSystemStatus,
        setFailsafeStatus,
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
