'use client';

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { PointCloudConfig, ColorMappingMode } from '../../types';
import { Eye, RotateCw } from 'lucide-react';

interface PointCloudControlsProps {
  config: PointCloudConfig;
  onChange: (config: PointCloudConfig) => void;
  pointsCount: number;
  loadingProgress: number;
}

export function PointCloudControls({
  config,
  onChange,
  pointsCount,
  loadingProgress,
}: PointCloudControlsProps) {
  const updateConfig = <K extends keyof PointCloudConfig>(
    key: K,
    value: PointCloudConfig[K]
  ) => {
    onChange({
      ...config,
      [key]: value,
    });
  };

  return (
    <Card className="border-zinc-850 bg-zinc-950/70 p-4 space-y-4 max-w-xs">
      <CardHeader className="p-0 border-none pb-2 flex flex-row justify-between items-center space-y-0">
        <CardTitle className="text-[10px] tracking-widest text-zinc-300 font-bold uppercase">
          LiDAR Control
        </CardTitle>
        {loadingProgress < 100 && (
          <span className="text-[9px] font-mono text-blue-400 animate-pulse">
            Loading {loadingProgress}%
          </span>
        )}
      </CardHeader>

      <CardContent className="p-0 space-y-4 text-xs font-medium text-zinc-450">
        {/* Color Mode Option */}
        <div className="space-y-1.5">
          <label className="text-[9px] text-zinc-500 uppercase tracking-wider block">
            Color Mode
          </label>
          <div className="grid grid-cols-2 gap-1">
            {(['height', 'uniform'] as ColorMappingMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => updateConfig('colorMode', mode)}
                className={`py-1 px-1.5 rounded font-mono text-[9px] uppercase cursor-pointer border ${
                  config.colorMode === mode
                    ? 'bg-blue-600/20 border-blue-500/35 text-blue-400'
                    : 'bg-transparent border-zinc-800 hover:bg-zinc-900/50 text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {mode === 'height' ? 'Height Map' : 'Uniform'}
              </button>
            ))}
          </div>
        </div>

        {/* Preset selectors for Point size */}
        <div className="space-y-1.5">
          <label className="text-[9px] text-zinc-500 uppercase tracking-wider block">
            Point Size
          </label>
          <div className="flex space-x-1">
            {[0.02, 0.05, 0.1, 0.15].map((size) => (
              <button
                key={size}
                onClick={() => updateConfig('pointSize', size)}
                className={`flex-1 py-1 rounded font-mono text-[9px] cursor-pointer border ${
                  config.pointSize === size
                    ? 'bg-blue-600/20 border-blue-500/35 text-blue-400 font-bold'
                    : 'bg-transparent border-zinc-800 hover:bg-zinc-900/50 text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {size.toFixed(2)}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-2 pt-2 border-t border-zinc-900/80">
          <button
            onClick={() => updateConfig('gridVisible', !config.gridVisible)}
            className="flex items-center justify-between w-full text-[10px] py-1 text-zinc-400 hover:text-zinc-200 cursor-pointer"
          >
            <span>Toggle Grid Map</span>
            <Eye
              className={`w-3.5 h-3.5 ${config.gridVisible ? 'text-blue-500' : 'text-zinc-700'}`}
            />
          </button>

          <button
            onClick={() => updateConfig('axesVisible', !config.axesVisible)}
            className="flex items-center justify-between w-full text-[10px] py-1 text-zinc-400 hover:text-zinc-200 cursor-pointer"
          >
            <span>Toggle XYZ Axes</span>
            <Eye
              className={`w-3.5 h-3.5 ${config.axesVisible ? 'text-blue-500' : 'text-zinc-700'}`}
            />
          </button>

          <button
            onClick={() => updateConfig('autoRotate', !config.autoRotate)}
            className="flex items-center justify-between w-full text-[10px] py-1 text-zinc-400 hover:text-zinc-200 cursor-pointer"
          >
            <span>Auto Rotate Scene</span>
            <RotateCw
              className={`w-3.5 h-3.5 ${config.autoRotate ? 'text-blue-500 animate-spin' : 'text-zinc-700'}`}
            />
          </button>
        </div>

        <div className="pt-2 border-t border-zinc-900/80 text-[9px] font-mono text-zinc-500 flex justify-between">
          <span>Points count:</span>
          <span className="text-zinc-300 font-semibold">
            {pointsCount.toLocaleString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
export default PointCloudControls;
