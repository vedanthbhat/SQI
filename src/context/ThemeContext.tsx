import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('sqi_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light'; // Default to light mode (Beige, Red, Black)
  });

  useEffect(() => {
    localStorage.setItem('sqi_theme', theme);
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light', 'theme-light');
      root.classList.remove('dark', 'theme-dark');
      root.setAttribute('data-theme', 'light');
    } else {
      root.classList.add('dark', 'theme-dark');
      root.classList.remove('light', 'theme-light');
      root.setAttribute('data-theme', 'dark');
    }
  }, [theme]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
