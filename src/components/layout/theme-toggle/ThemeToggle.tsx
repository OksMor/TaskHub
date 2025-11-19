'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  return (
    <div>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 bg-card rounded-full">
        {theme === 'dark' ? <Sun /> : <Moon />}
      </button>
    </div>
  );
}
