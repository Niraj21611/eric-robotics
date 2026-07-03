'use client';

import * as React from 'react';
import { useDashboardState } from './use-dashboard-state';

export function useKeyboardMovement() {
  const { mode, emergencyStop, setMovement } = useDashboardState();
  const pressedKeysRef = React.useRef<Set<string>>(new Set());

  React.useEffect(() => {
    if (emergencyStop || mode === 'AUTO') {
      pressedKeysRef.current.clear();
      setMovement(0, 0);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (emergencyStop || mode === 'AUTO') return;

      const key = e.key.toLowerCase();
      if (
        [
          'w',
          's',
          'a',
          'd',
          'arrowup',
          'arrowdown',
          'arrowleft',
          'arrowright',
        ].includes(key)
      ) {
        pressedKeysRef.current.add(key);
        updateMovement();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (pressedKeysRef.current.has(key)) {
        pressedKeysRef.current.delete(key);
        updateMovement();
      }
    };

    const updateMovement = () => {
      let linear = 0;
      let angular = 0;

      const keys = pressedKeysRef.current;
      if (keys.has('w') || keys.has('arrowup')) {
        linear = 0.6;
      }
      if (keys.has('s') || keys.has('arrowdown')) {
        linear = -0.6;
      }
      if (keys.has('a') || keys.has('arrowleft')) {
        angular = 0.45;
      }
      if (keys.has('d') || keys.has('arrowright')) {
        angular = -0.45;
      }

      setMovement(linear, angular);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      setMovement(0, 0);
    };
  }, [mode, emergencyStop, setMovement]);
}
export default useKeyboardMovement;
