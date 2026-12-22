import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/theme-context';
import { Button } from './ui/button';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme"
      className={`flex items-center rounded-full p-1 bg-[var(--bg-soft)] border border-[var(--card-border)] ${className}`}
    >
      <Button
        variant={theme === 'light' ? 'secondary' : 'ghost'}
        size="icon"
        onClick={() => setTheme('light')}
        className={`rounded-full ${theme === 'light' ? 'text-[var(--accent)] ring-1 ring-[var(--accent)]' : ''}`}
        aria-label="Switch to light theme"
        aria-pressed={theme === 'light'}
      >
        <Sun className="h-4 w-4" />
      </Button>
      <Button
        variant={theme === 'dark' ? 'secondary' : 'ghost'}
        size="icon"
        onClick={() => setTheme('dark')}
        className={`rounded-full ${theme === 'dark' ? 'text-[var(--accent)] ring-1 ring-[var(--accent)]' : ''}`}
        aria-label="Switch to dark theme"
        aria-pressed={theme === 'dark'}
      >
        <Moon className="h-4 w-4" />
      </Button>
    </div>
  );
}
