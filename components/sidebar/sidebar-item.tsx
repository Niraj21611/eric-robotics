'use client';

import * as React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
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
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative flex items-center w-full rounded-lg transition-all duration-200 cursor-pointer select-none group focus:outline-none border border-transparent',
        collapsed ? 'justify-center p-3 h-11' : 'space-x-3 px-4 py-3 h-11',
        active
          ? 'text-blue-400 bg-zinc-900 border-zinc-800 shadow-inner'
          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
      )}
    >
      <Icon
        className={cn(
          'w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-105',
          active ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'
        )}
      />

      {!collapsed && (
        <span className="text-xs font-semibold tracking-wider uppercase flex-1 text-left whitespace-nowrap">
          {label}
        </span>
      )}

      {!collapsed && badge !== undefined && (
        <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-4 text-center">
          {badge}
        </span>
      )}

      {active && (
        <motion.div
          layoutId="active-pill"
          className="absolute left-0 w-1 h-5 rounded-r bg-blue-500"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </button>
  );
}
export default SidebarItem;
