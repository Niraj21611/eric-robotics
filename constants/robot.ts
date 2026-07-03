import { RobotTelemetry } from '../types';

export const BATTERY_THRESHOLDS = {
  WARNING: 25,  // percentage
  CRITICAL: 15, // percentage
};

export const TEMPERATURE_THRESHOLDS = {
  WARNING: 65,  // Celsius
  CRITICAL: 80, // Celsius
};

export const PING_THRESHOLDS = {
  WARNING: 100,  // ms
  CRITICAL: 250, // ms
};

export const CPU_THRESHOLDS = {
  WARNING: 75,  // percentage
  CRITICAL: 90, // percentage
};

export const DEFAULT_TELEMETRY: RobotTelemetry = {
  connectionStatus: 'disconnected',
  mode: 'manual',
  battery: {
    level: 85,
    voltage: 24.2,
    current: 1.2,
    temperature: 32.5,
    health: 98,
  },
  movement: {
    linearVelocity: 0.0,
    angularVelocity: 0.0,
    position: { x: 0.0, y: 0.0, z: 0.0 },
    orientation: { roll: 0.0, pitch: 0.0, yaw: 0.0 },
  },
  system: {
    cpuUsage: 14.5,
    ramUsage: 38.2,
    diskUsage: 22.1,
    temperature: 35.8,
    uptime: 3600,
  },
  joints: [
    { name: 'base_yaw', angle: 0.0, temperature: 28.4, load: 0.05 },
    { name: 'shoulder_pitch', angle: 15.0, temperature: 29.1, load: 0.12 },
    { name: 'elbow_pitch', angle: -45.0, temperature: 31.0, load: 0.18 },
    { name: 'wrist_pitch', angle: 30.0, temperature: 27.5, load: 0.02 },
    { name: 'wrist_roll', angle: 0.0, temperature: 26.8, load: 0.01 },
  ],
  ping: 15,
};
