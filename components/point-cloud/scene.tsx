'use client';

import * as React from 'react';
import { OrbitControls } from '@react-three/drei';
import { PCDViewer } from './pcd-viewer';
import { PointCloudConfig, PointCloudStats } from '../../types';

interface SceneProps {
  config: PointCloudConfig;
  pcdUrl: string;
  onStatsUpdate?: (stats: PointCloudStats) => void;
}

export function Scene({ config, pcdUrl, onStatsUpdate }: SceneProps) {
  return (
    <>
      {/* Standard Scene Lighting */}
      <ambientLight intensity={1.0} />
      <pointLight position={[100, 100, 100]} intensity={1.5} />

      {/* R3F Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        makeDefault
        autoRotate={config.autoRotate}
        autoRotateSpeed={config.rotationSpeed * 5}
      />

      {/* Grid helpers mapping coordinate spaces */}
      {config.gridVisible && (
        <gridHelper
          args={[config.gridSize, config.gridDivisions, '#3f3f46', '#18181b']}
          position={[0, -0.01, 0]}
        />
      )}

      {/* Visual RGB axes representation */}
      {config.axesVisible && <axesHelper args={[5]} />}

      {/* Loader & Mesh components */}
      <PCDViewer config={config} url={pcdUrl} onStatsUpdate={onStatsUpdate} />
    </>
  );
}
export default Scene;
