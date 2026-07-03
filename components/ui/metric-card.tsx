'use client';

import * as React from 'react';
import { Card, CardContent } from './card';
import { cn } from '../../lib/utils';

interface MetricCardProps {
  title: string;
  value: React.ReactNode;
  description?: string;
  icon?: React.ReactNode;
  trend?: {
    value: string | number;
    direction: 'up' | 'down' | 'neutral';
  };
  className?: string;
}

export function MetricCard({
  title,
  value,
  description,
  icon,
  trend,
  className,
}: MetricCardProps) {
  return (
    <Card
      hoverable
      className={cn('bg-zinc-950/50 border-zinc-850 shadow-lg', className)}
    >
      <CardContent className="p-4 flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-[9px] uppercase font-mono tracking-widest text-zinc-500">
            {title}
          </p>
          <div className="text-xl font-bold text-zinc-150 tracking-tight">
            {value}
          </div>
          {description && (
            <p className="text-[9px] font-mono text-zinc-500">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-col items-end justify-between space-y-3">
          {icon && (
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
              {icon}
            </div>
          )}
          {trend && (
            <span
              className={cn(
                'text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border',
                trend.direction === 'up' &&
                  'text-emerald-400 bg-emerald-950/15 border-emerald-900/30',
                trend.direction === 'down' &&
                  'text-amber-400 bg-amber-950/15 border-amber-900/30',
                trend.direction === 'neutral' &&
                  'text-zinc-500 bg-zinc-900 border-zinc-800'
              )}
            >
              {trend.value}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
export default MetricCard;
