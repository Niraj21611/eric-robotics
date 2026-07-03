import { CameraStreamConfig } from '../types';

export const CAMERA_RESOLUTIONS = ['360p', '480p', '720p', '1080p'] as const;
export const CAMERA_FPS_OPTIONS = [15, 30, 60] as const;

export const DEFAULT_CAMERA_FEEDS: CameraStreamConfig[] = [
  {
    id: 'front',
    name: 'Front Navigation Cam',
    resolution: '720p',
    fps: 30,
    isLive: true,
    codec: 'H.264',
    latency: 42,
    sourceUrl: '/video/warehouse.mp4',
  },
  {
    id: 'back',
    name: 'Rear Docking Cam',
    resolution: '480p',
    fps: 15,
    isLive: false,
    codec: 'H.264',
    latency: 68,
    sourceUrl: '/video/warehouse.mp4',
  },
  {
    id: 'depth',
    name: 'Front Depth Map',
    resolution: '480p',
    fps: 30,
    isLive: true,
    codec: 'VP8',
    latency: 48,
    sourceUrl: '/video/warehouse.mp4',
  },
  {
    id: 'manipulator',
    name: 'Gripper End-Effector',
    resolution: '720p',
    fps: 30,
    isLive: true,
    codec: 'H.264',
    latency: 55,
    sourceUrl: '/video/warehouse.mp4',
  },
];
