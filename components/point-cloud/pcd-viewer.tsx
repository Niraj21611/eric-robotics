'use client';

import * as React from 'react';
import * as THREE from 'three';
import { usePCDLoader } from '../../hooks/use-pcd-loader';
import { PointCloudConfig, PointCloudStats } from '../../types';

interface PCDViewerProps {
  config: PointCloudConfig;
  url: string;
  onStatsUpdate?: (stats: PointCloudStats) => void;
}

export function PCDViewer({ config, url, onStatsUpdate }: PCDViewerProps) {
  const { points, stats } = usePCDLoader(url);

  // Sync loaded stats to dashboard container
  React.useEffect(() => {
    if (onStatsUpdate) {
      onStatsUpdate(stats);
    }
  }, [stats, onStatsUpdate]);

  // Adjust material points configurations dynamically
  React.useEffect(() => {
    if (!points) return;

    const geometry = points.geometry;
    const material = points.material as THREE.PointsMaterial;

    if (material) {
      material.size = config.pointSize;
      material.sizeAttenuation = true;
    }

    const positionAttr = geometry.attributes.position;
    if (positionAttr) {
      const count = positionAttr.count;

      if (config.colorMode === 'height') {
        const colors = new Float32Array(count * 3);
        let minY = Infinity;
        let maxY = -Infinity;

        // First pass: find vertical extents
        for (let i = 0; i < count; i++) {
          const y = positionAttr.getY(i);
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }

        const yRange = maxY - minY || 1;

        // Second pass: map vertical positioning to color gradient
        for (let i = 0; i < count; i++) {
          const y = positionAttr.getY(i);
          const normalizedY = (y - minY) / yRange;

          const color = new THREE.Color();
          // HSL gradient shifting from cool blue to vibrant hot red
          color.setHSL(0.65 * (1 - normalizedY), 0.9, 0.5);

          colors[i * 3] = color.r;
          colors[i * 3 + 1] = color.g;
          colors[i * 3 + 2] = color.b;
        }

        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        if (material) {
          material.vertexColors = true;
        }
      } else if (config.colorMode === 'uniform') {
        const colors = new Float32Array(count * 3);
        const uniformColor = new THREE.Color(config.uniformColor);

        for (let i = 0; i < count; i++) {
          colors[i * 3] = uniformColor.r;
          colors[i * 3 + 1] = uniformColor.g;
          colors[i * 3 + 2] = uniformColor.b;
        }

        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        if (material) {
          material.vertexColors = true;
        }
      }

      if (geometry.attributes.color) {
        geometry.attributes.color.needsUpdate = true;
      }
    }
  }, [points, config.pointSize, config.colorMode, config.uniformColor]);

  if (!points) return null;

  return <primitive object={points} />;
}
export default PCDViewer;
