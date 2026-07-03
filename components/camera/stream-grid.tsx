'use client';

import * as React from 'react';
import { CameraViewport } from './camera-viewport';
import { DEFAULT_CAMERA_FEEDS } from '../../constants/camera';

export function StreamGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
      {DEFAULT_CAMERA_FEEDS.map((feed) => (
        <CameraViewport key={feed.id} feed={feed} />
      ))}
    </div>
  );
}
export default StreamGrid;
