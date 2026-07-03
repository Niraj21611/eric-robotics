'use client';

import * as React from 'react';
import {
  LayoutDashboard,
  Map,
  Camera,
  BarChart3,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  Menu,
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
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'camera', label: 'Camera', icon: Camera, badge: 3 },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle Navigation Menu"
        className="lg:hidden fixed bottom-4 right-4 z-50 p-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-zinc-950 active:scale-95 cursor-pointer"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Main Sidebar Element */}
      <aside
        className={cn(
          'flex flex-col h-full bg-zinc-950/95 border-r border-zinc-900/80 transition-all duration-300 relative select-none z-40',
          collapsed ? 'w-16' : 'w-60',
          // Mobile state handling
          'fixed inset-y-0 left-0 -translate-x-full lg:translate-x-0 lg:static',
          mobileOpen && 'translate-x-0 w-60',
          className
        )}
      >
        {/* Brand header logo */}
        <div className="flex items-center justify-between px-4 border-b border-zinc-900/80 h-16 shrink-0">
          {(!collapsed || mobileOpen) ? (
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center font-bold text-xs text-white shadow-md">
                E
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs font-semibold tracking-wider text-zinc-200">
                  ERIC <span className="text-blue-500">ROBOTICS</span>
                </span>
                <span className="text-[7px] font-mono tracking-widest text-zinc-550 uppercase">
                  Insight.IO Deck
                </span>
              </div>
            </div>
          ) : (
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center font-bold text-xs text-white mx-auto shadow-md">
              E
            </div>
          )}
        </div>

        {/* Navigation list */}
        <nav
          className="flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-none"
          role="navigation"
          aria-label="Sidebar Menu"
        >
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={currentTab === item.id}
              collapsed={collapsed && !mobileOpen}
              badge={item.badge}
              onClick={() => {
                onTabChange(item.id);
                setMobileOpen(false); // close panel on mobile select
              }}
            />
          ))}
        </nav>

        {/* Collapse button for Desktops */}
        <div className="p-2 border-t border-zinc-900/80 flex justify-end shrink-0 hidden lg:flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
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

      {/* Backdrop overlay for mobile sidebar */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-opacity"
        />
      )}
    </>
  );
}
export default Sidebar;
