'use client';

import * as React from 'react';
import {
  LayoutDashboard,
  Radio,
  Cpu,
  Settings,
  ChevronLeft,
  ChevronRight,
  HardDrive,
} from 'lucide-react';
import { SidebarItem } from './sidebar-item';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  className?: string;
}

export function Sidebar({ currentTab, onTabChange, className }: SidebarProps) {
  const [collapsed, setCollapsed] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'cameras', label: 'Cameras', icon: Radio, badge: 3 },
    { id: 'pointcloud', label: '3D LiDAR PCD', icon: Cpu },
    { id: 'diagnostics', label: 'Diagnostics', icon: HardDrive, badge: '!' },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-zinc-950/90 border-r border-zinc-900/80 transition-all duration-300 relative select-none',
        collapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      {/* Brand logo header */}
      <div className="flex items-center justify-between px-4 border-b border-zinc-900/85 h-16">
        {!collapsed ? (
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center font-bold text-xs text-white">
              E
            </div>
            <span className="font-mono text-xs font-semibold tracking-wider text-zinc-200">
              ERIC <span className="text-blue-500">INSIGHT</span>
            </span>
          </div>
        ) : (
          <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center font-bold text-xs text-white mx-auto">
            E
          </div>
        )}
      </div>

      {/* Navigation menu items */}
      <nav className="flex-1 px-2 py-4 space-y-1.5">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={currentTab === item.id}
            collapsed={collapsed}
            badge={item.badge}
            onClick={() => onTabChange(item.id)}
          />
        ))}
      </nav>

      {/* Collapse controls */}
      <div className="p-2 border-t border-zinc-900/80 flex justify-end">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 text-zinc-500 hover:text-zinc-300 mx-auto cursor-pointer"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>
    </aside>
  );
}
export default Sidebar;
