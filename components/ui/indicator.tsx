'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

interface IndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
  className?: string;
}

export function Indicator({
  label,
  value,
  className,
  ...props
}: IndicatorProps) {
  return (
    <div
      className={cn(
        'flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/85 px-2.5 py-1 rounded-md text-[9px] font-mono select-none text-zinc-400 h-7',
        className
      )}
      {...props}
    >
      <span className="text-zinc-550 uppercase tracking-wider text-[7.5px] font-semibold">
        {label}:
      </span>
      <div className="font-bold text-zinc-200 flex items-center">
        {value}
      </div>
    </div>
  );
}
export default Indicator;
