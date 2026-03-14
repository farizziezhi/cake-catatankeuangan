'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

type ThemeMode = 'healthy' | 'crisis';

interface ThemeContextType {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('healthy');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const setMode = (newMode: ThemeMode) => {
    if (newMode === mode) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setModeState(newMode);
      setTimeout(() => setIsTransitioning(false), 600);
    }, 300);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    if (mode === 'crisis') {
      root.classList.add('crisis');
      root.classList.remove('healthy');
    } else {
      root.classList.add('healthy');
      root.classList.remove('crisis');
    }
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, isTransitioning }}>
      {isTransitioning && <div className="theme-transition-overlay" />}
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
