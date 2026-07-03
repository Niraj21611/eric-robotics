'use client';

import * as React from 'react';
import { TelemetryGrid } from './telemetry-grid';
import { DiagnosticLog } from './diagnostic-log';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { RobotTelemetry, DiagnosticAlert } from '../../types';
import { formatAngle, formatTemperature } from '../../lib/formatters';

interface StatusPanelProps {
  telemetry: RobotTelemetry;
  logs: DiagnosticAlert[];
  onClearLogs?: () => void;
}

export function StatusPanel({
  telemetry,
  logs,
  onClearLogs,
}: StatusPanelProps) {
  return (
    <div className="space-y-6 flex flex-col flex-1 select-none">
      {/* Primary Telemetry Grid */}
      <TelemetryGrid telemetry={telemetry} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Actuators / Joint details */}
        <Card className="lg:col-span-1 border-zinc-850 bg-zinc-950/80">
          <CardHeader className="py-2.5 px-4 border-b border-zinc-900/80">
            <CardTitle className="text-[10px] uppercase font-mono tracking-widest text-zinc-350 font-bold">
              Joint Actuators
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3.5">
            {telemetry.joints.map((joint) => (
              <div key={joint.name} className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-zinc-300 font-semibold">
                    {joint.name}
                  </span>
                  <span className="text-zinc-450 text-[9px]">
                    {formatAngle(joint.angle)} •{' '}
                    {formatTemperature(joint.temperature)}
                  </span>
                </div>
                {/* Visual load progress bar */}
                <div className="w-full bg-zinc-900/80 border border-zinc-800/80 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${joint.load * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Diagnostics Terminal Logs */}
        <div className="lg:col-span-2">
          <DiagnosticLog logs={logs} onClearLogs={onClearLogs} />
        </div>
      </div>
    </div>
  );
}
export default StatusPanel;
