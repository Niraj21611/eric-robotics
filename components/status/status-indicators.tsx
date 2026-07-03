'use client';

import * as React from 'react';
import { BatteryIndicator } from './battery-indicator';
import { SignalIndicator } from './signal-indicator';
import { RobotTelemetry } from '../../types/robot';
import { Cpu, Thermometer } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatusIndicatorsProps {
  telemetry: RobotTelemetry;
  className?: string;
}

export function StatusIndicators({
  telemetry,
  className,
}: StatusIndicatorsProps) {
  const isConnected = telemetry.connectionStatus === 'connected';

  return (
    <div className={cn('flex items-center space-x-2 sm:space-x-3', className)}>
      <SignalIndicator pingMs={telemetry.ping} connected={isConnected} />

      <BatteryIndicator
        level={telemetry.battery.level}
        voltage={telemetry.battery.voltage}
        isCharging={telemetry.battery.current < 0}
      />

      {/* CPU Usage mini status block */}
      <div className="hidden sm:flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/85 px-2.5 py-1 rounded-md text-[9px] font-mono select-none text-zinc-400">
        <Cpu className="w-3.5 h-3.5 text-zinc-500" />
        <div className="flex flex-col leading-tight">
          <span className="text-zinc-550 uppercase tracking-widest text-[7.5px]">
            CPU
          </span>
          <span className="font-bold text-zinc-200">
            {telemetry.system.cpuUsage.toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Core temperature status block */}
      <div className="hidden sm:flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/85 px-2.5 py-1 rounded-md text-[9px] font-mono select-none text-zinc-400">
        <Thermometer className="w-3.5 h-3.5 text-zinc-500" />
        <div className="flex flex-col leading-tight">
          <span className="text-zinc-550 uppercase tracking-widest text-[7.5px]">
            Temp
          </span>
          <span className="font-bold text-zinc-200">
            {telemetry.system.temperature.toFixed(0)}°C
          </span>
        </div>
      </div>
    </div>
  );
}
export default StatusIndicators;
