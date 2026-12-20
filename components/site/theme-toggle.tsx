'use client';

import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const dark = root.classList.toggle('dark');
    const theme = dark ? 'dark' : 'white';
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem('analyst-theme', theme);
    } catch {
      // The theme still applies to this document when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-800/85 text-cyan-50 shadow-sm transition-colors hover:bg-slate-700/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-cyan-50/85 dark:text-slate-900 dark:hover:bg-cyan-100/85"
    >
      <span className="inline-flex dark:hidden" title="Dark theme">
        <Moon size={16} aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:inline-flex" title="White theme">
        <Sun size={16} aria-hidden="true" />
        <span className="sr-only">Switch to white theme</span>
      </span>
    </button>
  );
}
