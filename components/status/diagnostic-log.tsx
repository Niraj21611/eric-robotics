'use client';

import * as React from 'react';
import { DiagnosticAlert } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Terminal, ShieldAlert, Ban, Info } from 'lucide-react';

interface DiagnosticLogProps {
  logs: DiagnosticAlert[];
  onClearLogs?: () => void;
}

export function DiagnosticLog({ logs, onClearLogs }: DiagnosticLogProps) {
  const [filter, setFilter] = React.useState<
    'all' | 'info' | 'warn' | 'error' | 'critical'
  >('all');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const filteredLogs = logs.filter(
    (log) => filter === 'all' || log.level === filter
  );

  const getAlertIcon = (level: DiagnosticAlert['level']) => {
    switch (level) {
      case 'info':
        return <Info className="w-3.5 h-3.5 text-blue-400" />;
      case 'warn':
        return <ShieldAlert className="w-3.5 h-3.5 text-amber-500 animate-pulse" />;
      case 'error':
      case 'critical':
        return <Ban className="w-3.5 h-3.5 text-red-500 animate-pulse" />;
    }
  };

  const getLogColorClass = (level: DiagnosticAlert['level']) => {
    switch (level) {
      case 'info':
        return 'text-zinc-300';
      case 'warn':
        return 'text-amber-400';
      case 'error':
        return 'text-red-400 font-semibold';
      case 'critical':
        return 'text-red-500 font-bold border-l border-red-500 pl-1 bg-red-950/10';
    }
  };

  return (
    <Card className="flex flex-col border-zinc-850 bg-zinc-950/80 h-[300px]">
      <CardHeader className="flex flex-row justify-between items-center py-2.5 px-4 border-b border-zinc-900 shrink-0 space-y-0">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-blue-500" />
          <CardTitle className="text-[10px] uppercase font-mono tracking-widest text-zinc-300">
            Diagnostics console
          </CardTitle>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex bg-zinc-900 border border-zinc-800 rounded p-0.5 space-x-0.5 text-[9px] font-mono select-none">
            {(['all', 'info', 'warn', 'error'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`px-1.5 py-0.5 rounded uppercase cursor-pointer transition-colors ${
                  filter === level
                    ? 'bg-zinc-800 text-zinc-150 font-semibold'
                    : 'text-zinc-550 hover:text-zinc-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          {onClearLogs && (
            <button
              onClick={onClearLogs}
              className="text-[9px] font-mono uppercase bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-200 px-2 py-0.5 rounded cursor-pointer transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </CardHeader>

      <CardContent
        className="flex-1 overflow-auto p-4 space-y-2 font-mono text-[10px] leading-relaxed scrollbar-thin scrollbar-thumb-zinc-850"
        ref={scrollRef}
      >
        {filteredLogs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-zinc-600 italic">
            No diagnostic messages logged.
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className={`flex items-start space-x-2 py-0.5 hover:bg-zinc-900/40 rounded px-1 transition-colors ${getLogColorClass(
                log.level
              )}`}
            >
              <span className="text-zinc-650 flex-shrink-0 select-none">
                [{new Date(log.timestamp).toLocaleTimeString()}]
              </span>
              <span className="flex-shrink-0 flex items-center mt-0.5">
                {getAlertIcon(log.level)}
              </span>
              <span className="text-blue-500 flex-shrink-0 font-semibold select-none">
                [{log.component.toUpperCase()}]
              </span>
              <span className="flex-1 break-words">{log.message}</span>
              {log.code > 0 && (
                <span className="text-zinc-600 text-[8px] select-none">
                  (err_{log.code})
                </span>
              )}
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
export default DiagnosticLog;
