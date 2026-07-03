import { KeyboardShortcut, ControlState } from '../types';

export const MAX_LINEAR_SPEED_LIMIT = 2.0;  // m/s max safety limit
export const MAX_ANGULAR_SPEED_LIMIT = 1.5; // rad/s max safety limit

export const DEFAULT_CONTROL_STATE: ControlState = {
  inputDevice: 'none',
  maxLinearSpeed: 1.0,
  maxAngularSpeed: 0.75,
  linearSpeedScale: 0.5,
  angularSpeedScale: 0.5,
  isEmergencyStopped: false,
};

export const TELEOPERATION_SHORTCUTS: KeyboardShortcut[] = [
  { key: 'W', action: 'Move Forward', description: 'Command linear velocity forward', category: 'teleoperation' },
  { key: 'S', action: 'Move Backward', description: 'Command linear velocity backward', category: 'teleoperation' },
  { key: 'A', action: 'Turn Left', description: 'Command positive angular velocity', category: 'teleoperation' },
  { key: 'D', action: 'Turn Right', description: 'Command negative angular velocity', category: 'teleoperation' },
  { key: 'Space', action: 'E-STOP', description: 'Trigger immediate Emergency Stop', category: 'system' },
  { key: 'Esc', action: 'Reset Estop / Release', description: 'Clear emergency stop state', category: 'system' },
  { key: '1, 2, 3, 4', action: 'Select Camera Feed', description: 'Quick-switch current primary camera stream', category: 'camera' },
  { key: 'G', action: 'Toggle Grid', description: 'Show/hide 3D coordinate grid', category: 'point-cloud' },
  { key: 'P', action: 'Toggle Orbit Rotation', description: 'Auto-rotate point cloud camera', category: 'point-cloud' },
];
