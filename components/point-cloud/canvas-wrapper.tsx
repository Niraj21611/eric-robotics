'use client';

import * as React from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './scene';
import { PointCloudConfig, PointCloudStats } from '../../types';
import { LoadingState } from '../common/loading-state';

interface CanvasWrapperProps {
  config: PointCloudConfig;
  pcdUrl: string;
  onStatsUpdate?: (stats: PointCloudStats) => void;
}

export function CanvasWrapper({
  config,
  pcdUrl,
  onStatsUpdate,
}: CanvasWrapperProps) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[400px] flex items-center justify-center bg-zinc-950 rounded-xl border border-zinc-900">
        <LoadingState message="Initializing WebGL Canvas..." />
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px] relative bg-zinc-950 rounded-xl overflow-hidden border border-zinc-900/80 shadow-2xl">
      <Canvas
        camera={{ position: config.cameraPosition, fov: 60 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <color attach="background" args={['#050507']} />
        <Scene config={config} pcdUrl={pcdUrl} onStatsUpdate={onStatsUpdate} />
      </Canvas>
    </div>
  );
}
export default CanvasWrapper;
