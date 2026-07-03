export type ControlInputDevice = 'keyboard' | 'joystick' | 'onscreen' | 'none';

export type WaypointStatus = 'pending' | 'active' | 'reached' | 'aborted';

export interface Waypoint {
  id: string;
  x: number;
  y: number;
  z: number;
  yaw?: number;
  status: WaypointStatus;
  label?: string;
}

export interface VelocityCommand {
  linear: number;  // x axis forward/backward (m/s)
  angular: number; // yaw rotation (rad/s)
}

export interface KeyboardShortcut {
  key: string;
  action: string;
  description: string;
  category: 'teleoperation' | 'camera' | 'point-cloud' | 'system';
}

export interface ControlState {
  inputDevice: ControlInputDevice;
  maxLinearSpeed: number;  // current speed limit cap (m/s)
  maxAngularSpeed: number; // current angular limit cap (rad/s)
  linearSpeedScale: number; // multiplier 0.0 - 1.0
  angularSpeedScale: number; // multiplier 0.0 - 1.0
  isEmergencyStopped: boolean;
}
