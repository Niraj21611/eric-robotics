'use client';

import * as React from 'react';
import { Canvas } from '@react-three/fiber';
import { usePointCloud } from '../../hooks/usePointCloud';
import { Loader } from './Loader';
import { ErrorFallback } from './ErrorFallback';
import { Controls } from './Controls';
import { Scene } from './scene';
import { cn } from '../../lib/utils';

import * as THREE from 'three';

interface OrbitControlsRef {
  target: THREE.Vector3;
  object: THREE.Camera;
  update: () => void;
}

interface PointCloudViewerProps {
  pcdUrl: string;
  className?: string;
}

export function PointCloudViewer({ pcdUrl, className }: PointCloudViewerProps) {
  const controlsRef = React.useRef<OrbitControlsRef>(null);
  const { points, isLoading, progress, error, retry } = usePointCloud(pcdUrl);

  const handleResetCamera = React.useCallback(() => {
    if (!controlsRef.current) return;
    const controls = controlsRef.current;
    controls.target.set(0, 0, 0);
    const camera = controls.object;
    if (camera) {
      camera.position.set(10, 10, 10);
      camera.lookAt(0, 0, 0);
      controls.update();
    }
  }, []);

  const handleFitScene = React.useCallback(() => {
    if (!points || !controlsRef.current) return;
    const geometry = points.geometry;
    geometry.computeBoundingSphere();
    const boundingSphere = geometry.boundingSphere;

    if (boundingSphere) {
      const { center, radius } = boundingSphere;
      const controls = controlsRef.current;
      controls.target.copy(center);

      const camera = controls.object;
      if (camera) {
        const offset = radius * 1.5;
        camera.position.set(
          center.x + offset,
          center.y + offset,
          center.z + offset
        );
        camera.lookAt(center);
        controls.update();
      }
    }
  }, [points]);

  return (
    <div
      className={cn(
        'relative w-full h-full min-h-[350px] bg-[#050507] rounded-xl border border-zinc-900/80 overflow-hidden shadow-2xl flex flex-col',
        className
      )}
    >
      {/* Loading State Overlay */}
      {isLoading && <Loader progress={progress} />}

      {/* Error Fallback Panel */}
      {error && <ErrorFallback error={error} onRetry={retry} />}

      {/* Render Canvas */}
      <div
        className={cn(
          'w-full h-full flex-1 transition-opacity duration-700 ease-in-out relative',
          isLoading || error ? 'opacity-0' : 'opacity-100'
        )}
      >
        <Canvas
          camera={{ position: [10, 10, 10], fov: 60 }}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
        >
          <color attach="background" args={['#050507']} />
          <Scene points={points} controlsRef={controlsRef} />
        </Canvas>

        {/* Floating View Adjuster Overlays */}
        {!isLoading && !error && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <Controls
              onResetCamera={handleResetCamera}
              onFitScene={handleFitScene}
            />
          </div>
        )}
      </div>
    </div>
  );
}
export default PointCloudViewer;
