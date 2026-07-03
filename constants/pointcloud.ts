import { PointCloudConfig } from '../types';

export const POINT_CLOUD_LIMIT_OPTIONS = [50000, 100000, 250000, 500000] as const;

export const DEFAULT_POINT_CLOUD_CONFIG: PointCloudConfig = {
  pointSize: 1.5,
  colorMode: 'height',
  uniformColor: '#3b82f6', // Tailwind blue-500
  gridVisible: true,
  gridSize: 20,
  gridDivisions: 20,
  axesVisible: true,
  autoRotate: false,
  rotationSpeed: 0.2,
  pointLimit: 250000,
  cameraPosition: [10, 10, 10],
  targetPosition: [0, 0, 0],
};

export const COLOR_MAPPING_LABELS = {
  height: 'Height Map (Z-axis)',
  intensity: 'Reflective Intensity',
  distance: 'Distance from Sensor',
  uniform: 'Uniform Color',
} as const;
