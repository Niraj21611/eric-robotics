'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

interface CameraTimestampProps {
  className?: string;
}

export function CameraTimestamp({ className }: CameraTimestampProps) {
  const [timestamp, setTimestamp] = React.useState<string>('');

  React.useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      // Print formatted date and time: YYYY-MM-DD HH:MM:SS
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const timeStr = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setTimestamp(`${year}-${month}-${day} ${timeStr}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  return (
    <div
      className={cn(
        'bg-zinc-950/85 backdrop-blur-sm border border-zinc-800 rounded px-3 py-1 font-mono text-[10px] text-zinc-400 select-none shadow-md',
        className
      )}
    >
      {timestamp || '0000-00-00 00:00:00'}
    </div>
  );
}
export default CameraTimestamp;
