'use client';

import * as React from 'react';
import { Wifi, AlertOctagon, Power } from 'lucide-react';
import { StatusIndicator } from '../common/status-indicator';
import { Button } from '../ui/button';
import { RobotConnectionStatus, RobotOperationMode } from '../../types';

interface HeaderProps {
  title: string;
  connectionStatus: RobotConnectionStatus;
  mode: RobotOperationMode;
  ping: number;
  activeAlertsCount: number;
  onEmergencyStop: () => void;
  isEmergencyStopped: boolean;
}

export function Header({
  title,
  connectionStatus,
  mode,
  ping,
  activeAlertsCount,
  onEmergencyStop,
  isEmergencyStopped,
}: HeaderProps) {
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
    <header className="flex items-center justify-between px-6 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md h-16 shrink-0 select-none">
      <div className="flex items-center space-x-4">
        <h1 className="text-sm font-semibold tracking-widest uppercase text-zinc-100">
          {title}
        </h1>
        <div className="h-4 w-px bg-zinc-800" />
        <StatusIndicator status={connectionStatus} showText />
        {connectionStatus === 'connected' && (
          <div className="flex items-center space-x-1 text-zinc-500 font-mono text-[10px]">
            <Wifi className="w-3.5 h-3.5 text-zinc-650" />
            <span>{ping}ms</span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-4">
        {/* Robot mode badge indicator */}
        <div className="hidden sm:flex items-center space-x-2 bg-zinc-900 px-3 py-1 rounded-md border border-zinc-800">
          <span className="text-[10px] font-mono uppercase text-zinc-400">Mode:</span>
          <StatusIndicator status={mode} showText />
        </div>

        {/* Warning Indicator */}
        {activeAlertsCount > 0 && (
          <div className="flex items-center space-x-1.5 text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-md">
            <AlertOctagon className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-semibold font-mono">{activeAlertsCount} Alerts</span>
          </div>
        )}

        {/* Timestamp */}
        <div className="text-xs font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-md">
          {time || '--:--:--'}
        </div>

        {/* E-Stop Trigger */}
        <Button
          variant={isEmergencyStopped ? 'glow' : 'destructive'}
          size="sm"
          onClick={onEmergencyStop}
          className="flex items-center space-x-1.5 h-8 font-mono text-xs cursor-pointer active:scale-95"
        >
          <Power className="w-3.5 h-3.5" />
          <span>{isEmergencyStopped ? 'ESTOP ENGAGED' : 'EMERGENCY STOP'}</span>
        </Button>
      </div>
    </header>
  );
}
export default Header;
