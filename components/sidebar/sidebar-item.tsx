'use client';

import * as React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
  badge?: string | number;
}

export function SidebarItem({
  icon: Icon,
  label,
  active = false,
  collapsed = false,
  onClick,
  badge,
}: SidebarItemProps) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'relative flex items-center w-full rounded-lg transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 focus-visible:ring-offset-zinc-950 border border-transparent outline-none h-11 group',
        collapsed ? 'justify-center p-3' : 'space-x-3 px-4 py-3',
        active
          ? 'text-blue-400 bg-zinc-900/60 border-zinc-800/80 shadow-inner'
          : 'text-zinc-450 hover:text-zinc-200'
      )}
    >
      {/* Framer motion hover backdrop */}
      <AnimatePresence>
        {isHovered && !active && (
          <motion.div
            layoutId="hover-backdrop"
            className="absolute inset-0 rounded-lg bg-zinc-900/30 border border-zinc-900/40 -z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
          />
        )}
      </AnimatePresence>

      <Icon
        className={cn(
          'w-4.5 h-4.5 flex-shrink-0 transition-transform duration-200 group-hover:scale-105 z-10',
          active ? 'text-blue-400' : 'text-zinc-550 group-hover:text-zinc-300'
        )}
      />

      {!collapsed && (
        <span className="text-[10px] font-mono font-semibold tracking-wider uppercase flex-1 text-left whitespace-nowrap z-10">
          {label}
        </span>
      )}

      {!collapsed && badge !== undefined && (
        <span className="bg-blue-600/90 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full min-w-4 text-center z-10 border border-blue-500/20">
          {badge}
        </span>
      )}

      {active && (
        <motion.div
          layoutId="active-pill"
          className="absolute left-0 w-[3px] h-5 rounded-r bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </button>
  );
}
export default SidebarItem;
