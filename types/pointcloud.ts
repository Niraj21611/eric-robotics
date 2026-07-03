export type ColorMappingMode = 'height' | 'intensity' | 'distance' | 'uniform';

export interface PointCloudConfig {
  pointSize: number;
  colorMode: ColorMappingMode;
  uniformColor: string; // Hex color string, e.g. '#00ff88'
  gridVisible: boolean;
  gridSize: number;
  gridDivisions: number;
  axesVisible: boolean;
  autoRotate: boolean;
  rotationSpeed: number;
  pointLimit: number;
  cameraPosition: [number, number, number];
  targetPosition: [number, number, number];
}

export interface PointCloudStats {
  pointsCount: number;
  loadingTime: number; // in ms
  renderFps: number;
  loadingProgress: number; // 0-100
  error?: string;
}
