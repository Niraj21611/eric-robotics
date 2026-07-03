'use client';

import * as React from 'react';
import { CameraStreamConfig } from '../../types/camera';
import { cn } from '../../lib/utils';

interface MiniCameraPreviewProps {
  feed: CameraStreamConfig;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function MiniCameraPreview({
  feed,
  active = false,
  onClick,
  className,
}: MiniCameraPreviewProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative rounded-lg overflow-hidden h-12 w-20 sm:h-14 sm:w-24 bg-zinc-950 border transition-all duration-300 cursor-pointer select-none active:scale-95 text-left flex-shrink-0 group',
        active
          ? 'border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.25)]'
          : 'border-zinc-800 hover:border-zinc-700'
      )}
    >
      {/* Video stream rendering wrapper */}
      <video
        src={feed.sourceUrl}
        autoPlay
        loop
        muted
        playsInline
        className={cn(
          'w-full h-full object-cover transition-opacity duration-300',
          active ? 'opacity-70' : 'opacity-35 group-hover:opacity-55'
        )}
      />

      {/* Mini tag header */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-1 py-0.5">
        <span className="text-[7.5px] font-mono font-semibold tracking-wider uppercase text-zinc-300 block truncate">
          {feed.id}
        </span>
      </div>

      {/* Tiny live dot indicator */}
      {feed.isLive && (
        <span className="absolute top-1 right-1 flex h-1 w-1">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1 w-1 bg-red-500" />
        </span>
      )}
    </button>
  );
}
export default MiniCameraPreview;
