'use client';

import * as React from 'react';
import { CameraStreamConfig, PointCloudConfig, PointCloudStats } from '../../types';
import { Card, CardHeader, CardContent } from '../ui/card';
import { MiniCameraPreview } from './mini-camera-preview';
import { CameraPanel as CameraPlayer } from './CameraPanel';
import { CanvasWrapper } from '../point-cloud/canvas-wrapper';
import { DEFAULT_CAMERA_FEEDS } from '../../constants/camera';
import { Video, Cpu } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraPanelProps {
  feeds?: CameraStreamConfig[];
  pcConfig: PointCloudConfig;
  pcStatsUpdate?: (stats: PointCloudStats) => void;
  className?: string;
}

export function CameraPanel({
  feeds = DEFAULT_CAMERA_FEEDS,
  pcConfig,
  pcStatsUpdate,
  className,
}: CameraPanelProps) {
  const [activeTab, setActiveTab] = React.useState<'camera' | 'lidar'>('camera');
  const [selectedFeedId, setSelectedFeedId] = React.useState(
    feeds[0]?.id || 'front'
  );

  const selectedFeed =
    feeds.find((f) => f.id === selectedFeedId) || feeds[0];

  return (
    <Card
      className={cn(
        'flex flex-col border-zinc-850 bg-zinc-950/40 overflow-hidden shadow-2xl flex-1 min-h-0',
        className
      )}
    >
      {/* View Select tabs */}
      <CardHeader className="py-2.5 px-4 border-b border-zinc-900/80 flex flex-row justify-between items-center space-y-0 shrink-0">
        <div className="flex bg-zinc-900/60 p-0.5 rounded-lg border border-zinc-850 select-none">
          <button
            onClick={() => setActiveTab('camera')}
            className={cn(
              'flex items-center space-x-1.5 px-3 py-1 rounded-[5px] text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer border',
              activeTab === 'camera'
                ? 'bg-zinc-800 border-zinc-700 text-zinc-150 font-semibold'
                : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'
            )}
          >
            <Video className="w-3.5 h-3.5" />
            <span>HD Feed</span>
          </button>

          <button
            onClick={() => setActiveTab('lidar')}
            className={cn(
              'flex items-center space-x-1.5 px-3 py-1 rounded-[5px] text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer border',
              activeTab === 'lidar'
                ? 'bg-zinc-800 border-zinc-700 text-zinc-150 font-semibold'
                : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'
            )}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>3D LiDAR</span>
          </button>
        </div>

        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline">
          {activeTab === 'camera'
            ? `Source: ${selectedFeed?.name}`
            : 'Sensor: Velodyne VLP-16'}
        </span>
      </CardHeader>

      <CardContent className="p-4 flex-1 flex flex-col space-y-4 min-h-0 relative">
        {/* Central Display deck with smooth cross-fade transitions */}
        <div className="flex-1 relative min-h-[320px] overflow-hidden rounded-xl">
          <AnimatePresence mode="wait">
            {activeTab === 'camera' && selectedFeed ? (
              <motion.div
                key="camera-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full"
              >
                <CameraPlayer
                  src={selectedFeed.sourceUrl}
                  cameraName={selectedFeed.name}
                  className="w-full h-full border-none shadow-none min-h-0 bg-transparent"
                />
              </motion.div>
            ) : (
              <motion.div
                key="lidar-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full"
              >
                <CanvasWrapper
                  config={pcConfig}
                  pcdUrl="/pcd/warehouse.pcd"
                  onStatsUpdate={pcStatsUpdate}
                />

                {/* PIP Mini Camera Preview in the bottom left of point cloud */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="absolute bottom-4 left-4 z-30"
                >
                  <button
                    onClick={() => setActiveTab('camera')}
                    className="relative block rounded-lg overflow-hidden h-16 w-28 bg-zinc-950/80 border border-zinc-800 hover:border-blue-500/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer active:scale-95 text-left group"
                  >
                    <video
                      src={selectedFeed?.sourceUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover opacity-45 group-hover:opacity-65 transition-opacity duration-300"
                    />
                    <div className="absolute inset-0 bg-black/25 flex flex-col justify-end p-1.5 select-none pointer-events-none">
                      <span className="text-[7.5px] font-mono font-bold tracking-widest text-zinc-300 uppercase leading-none truncate">
                        Warehouse Cam
                      </span>
                      <span className="text-[5.5px] font-mono text-zinc-550 uppercase tracking-wider mt-0.5 group-hover:text-blue-400 transition-colors">
                        Click to view feed
                      </span>
                    </div>
                    {/* Tiny blinking LIVE indicator */}
                    <span className="absolute top-1.5 right-1.5 flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
                    </span>
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Thumbnail Preview bar for secondary feeds */}
        {activeTab === 'camera' && (
          <div className="border-t border-zinc-900/80 pt-3 flex items-center space-x-2.5 overflow-x-auto select-none shrink-0 py-1 scrollbar-none">
            <span className="text-[8px] font-mono uppercase tracking-widest text-zinc-550 mr-1.5 flex-shrink-0">
              Streams:
            </span>
            {feeds.map((feed) => (
              <MiniCameraPreview
                key={feed.id}
                feed={feed}
                active={selectedFeedId === feed.id}
                onClick={() => setSelectedFeedId(feed.id)}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
export default CameraPanel;
