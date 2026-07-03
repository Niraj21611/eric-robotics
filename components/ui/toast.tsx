'use client';

import { Toaster as Sonner } from 'sonner';

export function Toaster() {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:bg-zinc-950 group-[.toaster]:text-zinc-200 group-[.toaster]:border-zinc-800 group-[.toaster]:shadow-xl',
          description: 'group-[.toast]:text-zinc-400 text-xs',
          actionButton:
            'group-[.toast]:bg-zinc-100 group-[.toast]:text-zinc-900',
          cancelButton:
            'group-[.toast]:bg-zinc-800 group-[.toast]:text-zinc-450',
        },
      }}
    />
  );
}
export default Toaster;
export { toast } from 'sonner';
