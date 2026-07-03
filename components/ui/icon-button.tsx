'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface IconButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
  > {
  icon: React.ReactNode;
  active?: boolean;
  label: string; // Required for ARIA accessibility
  className?: string;
  tooltipAlign?: 'top' | 'bottom' | 'left' | 'right';
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      active = false,
      label,
      className,
      tooltipAlign = 'top',
      ...props
    },
    ref
  ) => {
    let tooltipPos = 'bottom-full left-1/2 -translate-x-1/2 mb-1.5';
    if (tooltipAlign === 'bottom') {
      tooltipPos = 'top-full left-1/2 -translate-x-1/2 mt-1.5';
    } else if (tooltipAlign === 'left') {
      tooltipPos = 'right-full top-1/2 -translate-y-1/2 mr-1.5';
    } else if (tooltipAlign === 'right') {
      tooltipPos = 'left-full top-1/2 -translate-y-1/2 ml-1.5';
    }

    return (
      <div className="relative group/tooltip inline-flex">
        <motion.button
          ref={ref}
          type="button"
          aria-label={label}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={cn(
            'inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50 cursor-pointer outline-none',
            active
              ? 'bg-blue-600/15 border-blue-500/25 text-blue-400'
              : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-200 hover:bg-zinc-850',
            className
          )}
          {...props}
        >
          {icon}
        </motion.button>
        <span
          className={cn(
            'absolute px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-[8px] font-mono uppercase tracking-wider text-zinc-350 opacity-0 pointer-events-none group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100 transition-opacity duration-150 whitespace-nowrap z-50 shadow-md',
            tooltipPos
          )}
        >
          {label}
        </span>
      </div>
    );
  }
);
IconButton.displayName = 'IconButton';
export default IconButton;
