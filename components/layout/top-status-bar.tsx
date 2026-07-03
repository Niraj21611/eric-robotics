'use client';

import * as React from 'react';
import { StatusIndicators } from '../status/status-indicators';
import { EmergencyButton } from '../controls/emergency-button';
import { RobotTelemetry } from '../../types/robot';
import { AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TopStatusBarProps {
  telemetry: RobotTelemetry;
  activeAlertsCount: number;
  onEmergencyStop: () => void;
  isEmergencyStopped: boolean;
  className?: string;
}

export function TopStatusBar({
  telemetry,
  activeAlertsCount,
  onEmergencyStop,
  isEmergencyStopped,
  className,
}: TopStatusBarProps) {
  const [time, setTime] = React.useState<string>('');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={cn(
        'flex items-center justify-between px-4 sm:px-6 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md h-16 shrink-0 select-none w-full relative z-30',
        className
      )}
    >
      {/* Robot logo + connection badge */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center font-bold text-xs text-white shadow-lg shadow-blue-900/10">
            E
          </div>
          <span className="font-mono text-xs font-semibold tracking-wider text-zinc-200">
            INSIGHT<span className="text-blue-500">.IO</span>
          </span>
        </div>
        <div className="h-4 w-px bg-zinc-850 hidden sm:block" />
        <span className="hidden md:inline font-mono text-[9px] text-zinc-550 uppercase tracking-widest bg-zinc-900 border border-zinc-800/80 px-2 py-0.5 rounded">
          Agent Status: Operational
        </span>
      </div>

      {/* Center status indicators */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        <StatusIndicators telemetry={telemetry} />

        {activeAlertsCount > 0 && (
          <div className="hidden lg:flex items-center space-x-1 text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md text-[9px] font-semibold font-mono">
            <AlertCircle className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>{activeAlertsCount} alerts</span>
          </div>
        )}

        <div className="font-mono text-xs text-zinc-400 bg-zinc-900 border border-zinc-850 px-2.5 py-1 rounded-md h-7 flex items-center shadow-inner">
          {time || '--:--:--'}
        </div>

        {/* E-Stop safety button */}
        <EmergencyButton
          isStopped={isEmergencyStopped}
          onClick={onEmergencyStop}
        />
      </div>
    </header>
  );
}
export default TopStatusBar;
