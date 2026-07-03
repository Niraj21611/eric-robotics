'use client';

import * as React from 'react';
import * as THREE from 'three';

export function usePointCloud(url: string) {
  const [points, setPoints] = React.useState<THREE.Points | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [progress, setProgress] = React.useState(0);
  const [error, setError] = React.useState<string | null>(null);
  const [retryKey, setRetryKey] = React.useState(0);

  const retry = React.useCallback(() => {
    setRetryKey((prev) => prev + 1);
  }, []);

  React.useEffect(() => {
    if (!url) return;

    let active = true;
    setIsLoading(true);
    setProgress(0);
    setError(null);

    let loadedPoints: THREE.Points | null = null;

    // Load PCDLoader dynamically to prevent SSR failures in Next.js
    import('three/examples/jsm/loaders/PCDLoader.js')
      .then(({ PCDLoader }) => {
        if (!active) return;
        const loader = new PCDLoader();

        loader.load(
          url,
          (pointsObj) => {
            if (!active) {
              // Dispose if component unmounted while loading finished
              if (pointsObj.geometry) {
                pointsObj.geometry.dispose();
              }
              if (pointsObj.material) {
                if (Array.isArray(pointsObj.material)) {
                  pointsObj.material.forEach((mat) => mat.dispose());
                } else {
                  pointsObj.material.dispose();
                }
              }
              return;
            }

            // Standardize visual properties
            if (pointsObj.material instanceof THREE.PointsMaterial) {
              pointsObj.material.size = 0.04;
              pointsObj.material.vertexColors = true;
              pointsObj.material.sizeAttenuation = true;
            }

            loadedPoints = pointsObj;
            setPoints(pointsObj);
            setIsLoading(false);
            setProgress(100);
          },
          (xhr) => {
            if (!active) return;
            if (xhr.total > 0) {
              const currentProgress = Math.round(
                (xhr.loaded / xhr.total) * 100
              );
              setProgress(currentProgress);
            }
          },
          (err) => {
            if (!active) return;
            setIsLoading(false);
            setError(
              err instanceof Error
                ? err.message
                : 'Failed to load point cloud file'
            );
          }
        );
      })
      .catch((err) => {
        if (!active) return;
        setIsLoading(false);
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to initialize PCDLoader'
        );
      });

    return () => {
      active = false;
      setPoints(null);
      // Clean up GPU allocations
      if (loadedPoints) {
        if (loadedPoints.geometry) {
          loadedPoints.geometry.dispose();
        }
        if (loadedPoints.material) {
          if (Array.isArray(loadedPoints.material)) {
            loadedPoints.material.forEach((m) => m.dispose());
          } else {
            loadedPoints.material.dispose();
          }
        }
      }
    };
  }, [url, retryKey]);

  return { points, isLoading, progress, error, retry };
}
export default usePointCloud;
