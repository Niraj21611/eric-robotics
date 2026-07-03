import * as React from 'react';
import { cn } from '../../lib/utils';

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export function Tooltip({
  content,
  children,
  position = 'top',
  className,
}: TooltipProps) {
  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div className="relative group inline-flex">
      {children}
      <div
        className={cn(
          'absolute z-50 scale-90 opacity-0 pointer-events-none transition-all duration-150 ease-out group-hover:opacity-100 group-hover:scale-100 bg-zinc-950 border border-zinc-800 text-zinc-200 text-[11px] font-medium rounded-md px-2 py-1 shadow-xl whitespace-nowrap',
          positionClasses[position],
          className
        )}
      >
        {content}
      </div>
    </div>
  );
}
export default Tooltip;
