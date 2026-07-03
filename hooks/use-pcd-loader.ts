'use client';

import { useState, useEffect } from 'react';
import * as THREE from 'three';
import { PointCloudStats } from '../types';

export function usePCDLoader(url: string) {
  const [points, setPoints] = useState<THREE.Points | null>(null);
  const [stats, setStats] = useState<PointCloudStats>({
    pointsCount: 0,
    loadingTime: 0,
    loadingProgress: 0,
    renderFps: 60,
  });

  useEffect(() => {
    if (!url) return;

    let active = true;
    const startTime = performance.now();

    setStats((prev) => ({ ...prev, loadingProgress: 0, error: undefined }));

    // Import PCDLoader dynamically to avoid SSR errors during compilation
    import('three/examples/jsm/loaders/PCDLoader.js')
      .then(({ PCDLoader }) => {
        if (!active) return;
        const loader = new PCDLoader();

        loader.load(
          url,
          (pointsObj) => {
            if (!active) return;
            const endTime = performance.now();
            const count = pointsObj.geometry.attributes.position 
              ? pointsObj.geometry.attributes.position.count 
              : 0;

            // Make sure materials are ready for R3F visualization
            if (pointsObj.material instanceof THREE.PointsMaterial) {
              pointsObj.material.size = 0.05;
              pointsObj.material.vertexColors = true;
            }

            setPoints(pointsObj);
            setStats({
              pointsCount: count,
              loadingTime: endTime - startTime,
              loadingProgress: 100,
              renderFps: 60,
            });
          },
          (xhr) => {
            if (!active) return;
            if (xhr.total > 0) {
              const progress = Math.round((xhr.loaded / xhr.total) * 100);
              setStats((prev) => ({ ...prev, loadingProgress: progress }));
            }
          },
          (error) => {
            if (!active) return;
            setStats((prev) => ({
              ...prev,
              loadingProgress: 0,
              error: error instanceof Error ? error.message : 'Failed to load PCD file',
            }));
          }
        );
      })
      .catch((err) => {
        if (!active) return;
        setStats((prev) => ({
          ...prev,
          loadingProgress: 0,
          error: err instanceof Error ? err.message : 'Failed to initialize PCDLoader',
        }));
      });

    return () => {
      active = false;
      setPoints(null);
    };
  }, [url]);

  return { points, stats };
}
