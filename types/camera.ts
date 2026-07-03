export type CameraStreamId = 'front' | 'back' | 'left' | 'right' | 'depth' | 'manipulator';

export type CameraResolution = '360p' | '480p' | '720p' | '1080p';

export type StreamFPS = 15 | 30 | 60;

export interface CameraStreamConfig {
  id: CameraStreamId;
  name: string;
  resolution: CameraResolution;
  fps: StreamFPS;
  isLive: boolean;
  codec: string;
  latency: number; // latency in ms
  sourceUrl: string; // public/video stream path
}

export interface CameraSnapshot {
  id: string;
  timestamp: string; // ISO String
  cameraId: CameraStreamId;
  thumbnailUrl: string;
}
