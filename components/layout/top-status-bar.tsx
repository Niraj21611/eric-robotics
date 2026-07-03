'use client';

import * as React from 'react';
import { useDashboardState } from '../../hooks/use-dashboard-state';
import { StatusDot } from '../ui/status-dot';
import { StatusBadge } from '../ui/status-badge';
import { Indicator } from '../ui/indicator';
import { BatteryIndicator } from '../status/battery-indicator';
import { SignalIndicator } from '../status/signal-indicator';
import { EmergencyButton } from '../controls/emergency-button';
import { AlertCircle } from 'lucide-react';
import { formatUptime } from '../../lib/formatters';
import { cn } from '../../lib/utils';

interface TopStatusBarProps {
  className?: string;
}

export function TopStatusBar({ className }: TopStatusBarProps) {
  const {
    mode,
    battery,
    signalStrength,
    systemStatus,
    failsafeStatus,
    missionStatus,
    missionTime,
    emergencyStop,
    toggleEmergencyStop,
  } = useDashboardState();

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
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  return (
    <header
      className={cn(
        'flex items-center justify-between px-4 sm:px-6 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md h-16 shrink-0 select-none w-full relative z-30',
        className
      )}
    >
      {/* Brand logo + health indicator */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center font-bold text-xs text-white shadow-md">
            E
          </div>
          <span className="font-mono text-xs font-semibold tracking-wider text-zinc-200">
            INSIGHT<span className="text-blue-500">.IO</span>
          </span>
        </div>
        <div className="h-4 w-px bg-zinc-850 hidden md:block" />

        {/* System Health Status */}
        <div className="hidden md:flex items-center space-x-1.5 text-[9px] font-mono uppercase">
          <span className="text-zinc-550">Health:</span>
          <StatusDot
            state={
              systemStatus === 'HEALTHY'
                ? 'healthy'
                : systemStatus === 'WARNING'
                ? 'warning'
                : 'error'
            }
            pulse={systemStatus !== 'HEALTHY'}
          />
          <span
            className={cn(
              'font-bold tracking-wider',
              systemStatus === 'HEALTHY' && 'text-emerald-400',
              systemStatus === 'WARNING' && 'text-amber-400',
              systemStatus === 'ERROR' && 'text-red-400'
            )}
          >
            {systemStatus}
          </span>
        </div>
      </div>

      {/* Center status items */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Failsafe indicators */}
        <Indicator
          label="Failsafe"
          value={
            <StatusBadge
              variant={failsafeStatus === 'NORMAL' ? 'healthy' : 'triggered'}
              className="px-1.5 py-0"
            >
              {failsafeStatus}
            </StatusBadge>
          }
          className="hidden lg:flex"
        />

        {/* Current mode badges */}
        <Indicator
          label="Mode"
          value={
            <StatusBadge
              variant={mode === 'AUTO' ? 'active' : 'default'}
              className="px-1.5 py-0"
            >
              {mode}
            </StatusBadge>
          }
        />

        {/* Mission Status + Timer display */}
        <Indicator
          label="Mission"
          value={
            <div className="flex items-center space-x-1.5">
              <StatusDot
                state={missionStatus === 'RUNNING' ? 'active' : 'offline'}
                pulse={missionStatus === 'RUNNING'}
              />
              <span
                className={cn(
                  'text-[9px] font-mono font-semibold uppercase',
                  missionStatus === 'RUNNING' && 'text-blue-400',
                  missionStatus === 'PAUSED' && 'text-amber-450',
                  missionStatus === 'IDLE' && 'text-zinc-550'
                )}
              >
                {missionStatus}
              </span>
              {missionStatus !== 'IDLE' && (
                <span className="text-zinc-400 border-l border-zinc-800 pl-1.5 font-bold font-mono">
                  {formatUptime(missionTime)}
                </span>
              )}
            </div>
          }
        />

        <div className="h-4 w-px bg-zinc-850 hidden sm:block" />

        {/* Signal & Battery gauges */}
        <SignalIndicator pingMs={signalStrength.pingMs} connected={true} />

        <BatteryIndicator
          level={battery.level}
          voltage={battery.voltage}
          isCharging={battery.isCharging}
        />

        {/* Current Time Clock */}
        <div className="font-mono text-xs text-zinc-400 bg-zinc-900 border border-zinc-850 px-2.5 py-1 rounded-md h-7 flex items-center shadow-inner hidden sm:flex select-none">
          {time || '--:--:--'}
        </div>

        {/* E-Stop Switch */}
        <EmergencyButton
          isStopped={emergencyStop}
          onClick={toggleEmergencyStop}
        />
      </div>
    </header>
  );
}
export default TopStatusBar;
