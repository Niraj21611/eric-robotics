'use client';

import * as React from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  points: THREE.Points | null;
  gridVisible?: boolean;
  axesVisible?: boolean;
  controlsRef: React.RefObject<any>;
}

export function Scene({
  points,
  gridVisible = true,
  axesVisible = true,
  controlsRef,
}: SceneProps) {
  const { camera } = useThree();

  // Adjust camera to look at center when points are loaded
  React.useEffect(() => {
    if (points) {
      camera.lookAt(new THREE.Vector3(0, 0, 0));
    }
  }, [points, camera]);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.9} />
      <pointLight position={[50, 50, 50]} intensity={1.2} />

      {/* R3F Controls */}
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.05}
        makeDefault
      />

      {/* Visual reference grid helpers */}
      {gridVisible && (
        <gridHelper
          args={[20, 20, '#3f3f46', '#18181b']}
          position={[0, -0.01, 0]}
        />
      )}

      {/* Coordinate axes */}
      {axesVisible && <axesHelper args={[5]} />}

      {/* Render points primitives */}
      {points && <primitive object={points} />}
    </>
  );
}
export default Scene;
