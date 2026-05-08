import { useState, useEffect } from 'react';
import { Moon, Sun, Satellite } from 'lucide-react';

export default function Header() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/70 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <div className="flex items-center gap-2 text-primary">
        <Satellite className="w-8 h-8 text-blue-500" />
        <h1 className="text-xl font-bold tracking-tight">ISS Live Dashboard</h1>
      </div>
      <button
        onClick={() => setIsDark(!isDark)}
        className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground"
        aria-label="Toggle Dark Mode"
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </header>
  );
}
