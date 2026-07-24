import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { getInitialTheme, persistTheme, nextTheme } from '../lib/themeUtils';

const ThemeContext = createContext(null);

const initialTheme = getInitialTheme();
document.documentElement.setAttribute('data-theme', initialTheme);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    persistTheme(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTheme(t => nextTheme(t));
    setTimeout(() => setIsTransitioning(false), 300);
  }, [isTransitioning]);

  return (
    <ThemeContext.Provider value={{ theme, toggle, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
