'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

export function useCrisisMode(isCrisisMode: boolean) {
  const { mode, setMode } = useTheme();
  const prevCrisis = useRef(isCrisisMode);

  useEffect(() => {
    const targetMode = isCrisisMode ? 'crisis' : 'healthy';
    if (targetMode !== mode) {
      setMode(targetMode);
    }
    prevCrisis.current = isCrisisMode;
  }, [isCrisisMode, mode, setMode]);

  const justEnteredCrisis = isCrisisMode && !prevCrisis.current;

  return { mode, justEnteredCrisis };
}
