'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const statusBadgeVariants = cva(
  'inline-flex items-center rounded-md border px-2 py-0.5 text-[9px] font-mono font-semibold tracking-wider uppercase select-none',
  {
    variants: {
      variant: {
        default: 'border-zinc-800 bg-zinc-900 text-zinc-400',
        healthy:
          'border-emerald-500/25 bg-emerald-950/15 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.05)]',
        warning: 'border-amber-500/25 bg-amber-950/15 text-amber-400',
        error: 'border-red-500/25 bg-red-950/15 text-red-450 animate-pulse',
        active: 'border-blue-500/25 bg-blue-950/15 text-blue-400',
        triggered:
          'border-red-500/30 bg-red-950/30 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.1)] animate-pulse',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusBadgeVariants> {}

export function StatusBadge({ className, variant, ...props }: StatusBadgeProps) {
  return (
    <div
      className={cn(statusBadgeVariants({ variant }), className)}
      {...props}
    />
  );
}
export default StatusBadge;
