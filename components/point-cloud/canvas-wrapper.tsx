'use client';

import * as React from 'react';
import { PointCloudViewer } from './PointCloudViewer';
import { PointCloudConfig, PointCloudStats } from '../../types/pointcloud';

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
  return (
    <PointCloudViewer pcdUrl={pcdUrl} className="w-full h-full min-h-[400px]" />
  );
}
export default CanvasWrapper;
