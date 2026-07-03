'use client';

import * as React from 'react';
import { RobotTelemetry } from '../../types';
import { Card, CardContent } from '../ui/card';
import { formatVoltage, formatTemperature, formatUptime } from '../../lib/formatters';
import { Cpu, Battery, Gauge, Hourglass } from 'lucide-react';

interface TelemetryGridProps {
  telemetry: RobotTelemetry;
}

export function TelemetryGrid({ telemetry }: TelemetryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Battery */}
      <Card hoverable>
        <CardContent className="p-4 flex items-center space-x-4">
          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-blue-500 shadow-md">
            <Battery className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[9px] uppercase font-mono text-zinc-500 tracking-wider">
              Battery
            </p>
            <p className="text-lg font-bold text-zinc-100">
              {telemetry.battery.level}%
            </p>
            <p className="text-[9px] font-mono text-zinc-400">
              {formatVoltage(telemetry.battery.voltage)} • {telemetry.battery.current}A
            </p>
          </div>
        </CardContent>
      </Card>

      {/* CPU Usage */}
      <Card hoverable>
        <CardContent className="p-4 flex items-center space-x-4">
          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-indigo-500 shadow-md">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[9px] uppercase font-mono text-zinc-500 tracking-wider">
              CPU Usage
            </p>
            <p className="text-lg font-bold text-zinc-100">
              {telemetry.system.cpuUsage}%
            </p>
            <p className="text-[9px] font-mono text-zinc-400">
              Temp: {formatTemperature(telemetry.system.temperature)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Speed / Velocity */}
      <Card hoverable>
        <CardContent className="p-4 flex items-center space-x-4">
          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-sky-500 shadow-md">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[9px] uppercase font-mono text-zinc-500 tracking-wider">
              Velocity
            </p>
            <p className="text-lg font-bold text-zinc-100">
              {telemetry.movement.linearVelocity.toFixed(1)} m/s
            </p>
            <p className="text-[9px] font-mono text-zinc-400">
              Rot: {telemetry.movement.angularVelocity.toFixed(2)} rad/s
            </p>
          </div>
        </CardContent>
      </Card>

      {/* System Uptime */}
      <Card hoverable>
        <CardContent className="p-4 flex items-center space-x-4">
          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-emerald-500 shadow-md">
            <Hourglass className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[9px] uppercase font-mono text-zinc-500 tracking-wider">
              Uptime
            </p>
            <p className="text-lg font-bold text-zinc-100">
              {formatUptime(telemetry.system.uptime)}
            </p>
            <p className="text-[9px] font-mono text-zinc-400">
              RAM: {telemetry.system.ramUsage}%
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default TelemetryGrid;
