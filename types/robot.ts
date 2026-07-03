export type RobotConnectionStatus = 'connected' | 'disconnected' | 'reconnecting';

export type RobotOperationMode = 'manual' | 'autonomous' | 'docking' | 'estop';

export interface BatteryTelemetry {
  level: number;       // percentage 0-100
  voltage: number;     // in Volts
  current: number;     // in Amperes
  temperature: number; // in Celsius
  health: number;      // percentage 0-100
}

export interface Position3D {
  x: number;
  y: number;
  z: number;
}

export interface Orientation3D {
  roll: number;  // in degrees or radians
  pitch: number;
  yaw: number;
}

export interface MovementTelemetry {
  linearVelocity: number;  // m/s
  angularVelocity: number; // rad/s
  position: Position3D;
  orientation: Orientation3D;
}

export interface SystemTelemetry {
  cpuUsage: number;     // percentage 0-100
  ramUsage: number;     // percentage 0-100
  diskUsage: number;    // percentage 0-100
  temperature: number;  // average CPU temp in Celsius
  uptime: number;       // in seconds
}

export interface DiagnosticAlert {
  id: string;
  timestamp: string; // ISO String
  level: 'info' | 'warn' | 'error' | 'critical';
  component: string; // e.g., 'lidar', 'camera_front', 'motor_driver'
  message: string;
  code: number;
  resolved: boolean;
}

export interface JointState {
  name: string;
  angle: number; // in degrees or radians
  temperature: number; // in Celsius
  load: number; // percentage/normalized
}

export interface RobotTelemetry {
  connectionStatus: RobotConnectionStatus;
  mode: RobotOperationMode;
  battery: BatteryTelemetry;
  movement: MovementTelemetry;
  system: SystemTelemetry;
  joints: JointState[];
  ping: number; // in ms
}
