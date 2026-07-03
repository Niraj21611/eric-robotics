'use client';

import * as React from 'react';
import { CameraSkeleton } from './CameraSkeleton';
import { CameraOverlay } from './CameraOverlay';
import { CameraControls } from './CameraControls';
import { cn } from '../../lib/utils';

interface CameraPanelProps {
  src: string;
  cameraName: string;
  className?: string;
}

interface VendorHTMLElement extends HTMLDivElement {
  webkitRequestFullscreen?: () => Promise<void>;
  msRequestFullscreen?: () => Promise<void>;
}

interface VendorDocument extends Document {
  webkitExitFullscreen?: () => Promise<void>;
  msExitFullscreen?: () => Promise<void>;
}

export function CameraPanel({
  src,
  cameraName,
  className,
}: CameraPanelProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = React.useState(true);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isMuted, setIsMuted] = React.useState(true);
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  // Synchronize fullscreen states
  React.useEffect(() => {
    const handleFullscreenChange = () => {
      if (document.fullscreenElement === containerRef.current) {
        setIsFullscreen(true);
      } else {
        setIsFullscreen(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener(
        'webkitfullscreenchange',
        handleFullscreenChange
      );
      document.removeEventListener(
        'mozfullscreenchange',
        handleFullscreenChange
      );
      document.removeEventListener(
        'MSFullscreenChange',
        handleFullscreenChange
      );
    };
  }, []);

  // Trigger Play/Pause safely
  const handlePlayToggle = React.useCallback(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current
        .play()
        .catch((err) => console.log('Video play interrupted:', err));
      setIsPlaying(true);
    }
  }, [isPlaying]);

  // Trigger Mute/Unmute
  const handleMuteToggle = React.useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  }, [isMuted]);

  // Trigger Fullscreen APIs
  const handleFullscreenToggle = React.useCallback(() => {
    const el = containerRef.current as VendorHTMLElement | null;
    if (!el) return;

    if (!isFullscreen) {
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
      }
    } else {
      const doc = document as VendorDocument;
      if (doc.exitFullscreen) {
        doc.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
      } else if (doc.msExitFullscreen) {
        doc.msExitFullscreen();
      }
    }
  }, [isFullscreen]);

  // canplay buffer handler
  const handleCanPlay = React.useCallback(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative overflow-hidden group border border-zinc-850 bg-black flex flex-col rounded-xl aspect-video transition-all duration-300 w-full select-none',
        className
      )}
    >
      {/* Loading Skeleton */}
      {isLoading && <CameraSkeleton />}

      {/* Video Source element */}
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        onCanPlay={handleCanPlay}
        className={cn(
          'w-full h-full object-cover transition-opacity duration-500 ease-in-out',
          isLoading ? 'opacity-0' : 'opacity-75 group-hover:opacity-85'
        )}
      />

      {/* Overlays */}
      {!isLoading && (
        <>
          <CameraOverlay
            cameraName={cameraName}
            isFullscreen={isFullscreen}
            onFullscreenToggle={handleFullscreenToggle}
          />

          {/* Hover Control bar */}
          <div className="absolute bottom-4 inset-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20 pointer-events-auto">
            <CameraControls
              isPlaying={isPlaying}
              onPlayToggle={handlePlayToggle}
              isMuted={isMuted}
              onMuteToggle={handleMuteToggle}
              isFullscreen={isFullscreen}
              onFullscreenToggle={handleFullscreenToggle}
            />
          </div>
        </>
      )}
    </div>
  );
}
export default CameraPanel;
