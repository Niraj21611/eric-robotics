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
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, active = false, label, className, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        type="button"
        aria-label={label}
        whileTap={{ scale: 0.96 }}
        className={cn(
          'inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
          active
            ? 'bg-blue-600/15 border-blue-500/25 text-blue-400'
            : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-200 hover:bg-zinc-850',
          className
        )}
        {...props}
      >
        {icon}
      </motion.button>
    );
  }
);
IconButton.displayName = 'IconButton';
export default IconButton;
