import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
      return 'dark'; // Default to 'dark'
    }
    return 'dark'; // Default for server-side rendering or initial load
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const getSystemTheme = (): 'light' | 'dark' => {
      return mediaQuery.matches ? 'dark' : 'light';
    };

    const applyTheme = (selectedTheme: Theme) => {
      const resolvedTheme = selectedTheme === 'system' ? getSystemTheme() : selectedTheme;

      root.classList.toggle('dark', resolvedTheme === 'dark');
      localStorage.setItem('theme', selectedTheme); // Store the user's preference (light, dark, or system)
    };

    // Apply theme initially
    applyTheme(theme);

    // Add listener for system theme changes if current theme is 'system'
    const handleSystemThemeChange = () => {
      if (theme === 'system') {
        applyTheme('system'); // Re-apply 'system' to re-evaluate based on new system preference
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);

    // Cleanup listener
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [theme]); // Depend on 'theme' state to re-run effect when user changes theme

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
