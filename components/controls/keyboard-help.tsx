'use client';

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { TELEOPERATION_SHORTCUTS } from '../../constants/controls';
import { Keyboard } from 'lucide-react';

export function KeyboardHelp() {
  return (
    <Card className="border-zinc-850 bg-zinc-950/80 select-none">
      <CardHeader className="py-2.5 px-4 border-b border-zinc-900/80 flex flex-row items-center space-x-2 space-y-0">
        <Keyboard className="w-4 h-4 text-blue-500" />
        <CardTitle className="text-[10px] uppercase font-mono tracking-widest text-zinc-350 font-bold">
          Teleop Hotkeys
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-2.5 max-h-[250px] overflow-auto scrollbar-thin">
        {TELEOPERATION_SHORTCUTS.map((item) => (
          <div
            key={item.key}
            className="flex justify-between items-center text-[10px] font-mono border-b border-zinc-900/50 pb-1.5 last:border-0 last:pb-0"
          >
            <div className="space-y-0.5 pr-2">
              <p className="text-zinc-300 font-semibold">{item.action}</p>
              <p className="text-[9px] text-zinc-500">{item.description}</p>
            </div>
            <kbd className="bg-zinc-900 border border-zinc-800 text-blue-400 font-semibold px-2 py-0.5 rounded text-[9px] shadow-sm flex-shrink-0">
              {item.key}
            </kbd>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
export default KeyboardHelp;
