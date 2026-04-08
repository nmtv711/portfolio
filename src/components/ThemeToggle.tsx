'use client';

import * as React from 'react';
import { PORTFOLIO_THEME_STORAGE_KEY } from '@/libs/ThemeInlineScript';

type Theme = 'light' | 'dark';

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme =
    theme === 'dark' ? 'dark' : 'light';
}

function readStoredOrSystem(): Theme {
  const stored = localStorage.getItem(PORTFOLIO_THEME_STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

const btnClass =
  'ml-2 flex size-9 shrink-0 items-center justify-center rounded border border-border bg-green-dim p-1.5 font-mono text-muted transition-[color,box-shadow,border-color,background-color] duration-200 hover:border-green hover:text-green hover:shadow-[0_0_8px_rgba(0,255,65,0.15)]';

/**
 * Switches light/dark theme and persists the choice; before first use, the document follows the OS preference.
 * @param props - Optional extra class names merged onto the button.
 * @returns Theme control button or a layout-preserving placeholder before hydration.
 */
export function ThemeToggle(props: { className?: string }) {
  const [theme, setTheme] = React.useState<Theme | null>(null);

  React.useEffect(() => {
    setTheme(readStoredOrSystem());
  }, []);

  React.useEffect(() => {
    if (theme === null) {
      return;
    }
    applyTheme(theme);
  }, [theme]);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    function onPreferChange() {
      if (localStorage.getItem(PORTFOLIO_THEME_STORAGE_KEY)) {
        return;
      }
      setTheme(mq.matches ? 'dark' : 'light');
    }
    mq.addEventListener('change', onPreferChange);
    return () => {
      mq.removeEventListener('change', onPreferChange);
    };
  }, []);

  if (theme === null) {
    return (
      <span
        className={`inline-block size-9 shrink-0 ${props.className ?? ''}`}
        aria-hidden
      />
    );
  }

  const label =
    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      className={[btnClass, props.className].filter(Boolean).join(' ')}
      onClick={() => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(PORTFOLIO_THEME_STORAGE_KEY, next);
        applyTheme(next);
        setTheme(next);
      }}
      aria-label={label}
    >
      <span className="sr-only">{label}</span>
      {theme === 'dark' ? (
        <svg
          aria-hidden
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        <svg
          aria-hidden
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
          />
        </svg>
      )}
    </button>
  );
}
