'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

import { useDashboardState } from '../../hooks/use-dashboard-state';

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  topStatusBar: React.ReactNode;
  floatingControls?: React.ReactNode;
  className?: string;
}

export function DashboardLayout({
  children,
  sidebar,
  topStatusBar,
  floatingControls,
  className,
}: DashboardLayoutProps) {
  const { emergencyStop } = useDashboardState();

  return (
    <div
      className={cn(
        'flex h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-150 font-sans antialiased relative transition-colors duration-300',
        emergencyStop && 'shadow-[inset_0_0_80px_rgba(239,68,68,0.22)]'
      )}
    >
      {/* Sidebar section (left panel) */}
      <div className="flex-shrink-0 z-20 h-full relative">
        {sidebar}
      </div>

      {/* Main dashboard content container (right section) */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative">
        {topStatusBar}

        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-zinc-950 relative">
          <div
            className={cn(
              'max-w-7xl mx-auto h-full flex flex-col lg:grid lg:grid-cols-4 lg:gap-6 min-h-0 relative',
              className
            )}
          >
            {/* Core dashboard workspace */}
            <div className="lg:col-span-3 h-full flex flex-col min-h-0 space-y-4">
              {children}
            </div>

            {/* Controls panel section */}
            {floatingControls && (
              <div className="lg:col-span-1 mt-4 lg:mt-0 flex flex-col space-y-4 justify-between h-fit lg:h-full lg:sticky lg:top-0">
                {floatingControls}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default DashboardLayout;
