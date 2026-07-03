'use client';

import * as React from 'react';
import { BatteryIndicator } from './battery-indicator';
import { SignalIndicator } from './signal-indicator';
import { useDashboardState } from '../../hooks/use-dashboard-state';
import { Cpu, Thermometer } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatusIndicatorsProps {
  className?: string;
}

export function StatusIndicators({ className }: StatusIndicatorsProps) {
  const { battery, signalStrength, systemStatus, emergencyStop } = useDashboardState();
  const isConnected = !emergencyStop;

  return (
    <div className={cn('flex items-center space-x-2 sm:space-x-3', className)}>
      <SignalIndicator
        pingMs={emergencyStop ? 999 : signalStrength.pingMs}
        connected={isConnected}
      />

      <BatteryIndicator
        level={battery.level}
        voltage={battery.voltage}
        isCharging={battery.isCharging}
        className={cn(emergencyStop && 'border-red-900/35 bg-red-950/15 text-red-400 shadow-[0_0_8px_rgba(239,68,68,0.15)]')}
      />

      {/* CPU Usage mini status block */}
      <div
        className={cn(
          'hidden sm:flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/85 px-2.5 py-1 rounded-md text-[9px] font-mono select-none text-zinc-400',
          emergencyStop && 'border-red-900/20 bg-red-950/10 text-red-400'
        )}
      >
        <Cpu className={cn('w-3.5 h-3.5', emergencyStop ? 'text-red-500' : 'text-zinc-550')} />
        <div className="flex flex-col leading-tight">
          <span className="text-zinc-550 uppercase tracking-widest text-[7.5px]">
            CPU
          </span>
          <span className={cn('font-bold', emergencyStop ? 'text-red-400' : 'text-zinc-200')}>
            {emergencyStop ? 'LOCK' : '14%'}
          </span>
        </div>
      </div>

      {/* Core temperature status block */}
      <div
        className={cn(
          'hidden sm:flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/85 px-2.5 py-1 rounded-md text-[9px] font-mono select-none text-zinc-400',
          emergencyStop && 'border-red-900/20 bg-red-950/10 text-red-400'
        )}
      >
        <Thermometer
          className={cn('w-3.5 h-3.5', emergencyStop ? 'text-red-500' : 'text-zinc-550')}
        />
        <div className="flex flex-col leading-tight">
          <span className="text-zinc-550 uppercase tracking-widest text-[7.5px]">
            Temp
          </span>
          <span className={cn('font-bold', emergencyStop ? 'text-red-400' : 'text-zinc-200')}>
            {emergencyStop ? 'LOCK' : '35°C'}
          </span>
        </div>
      </div>
    </div>
  );
}
export default StatusIndicators;
