import { useEffect, useState } from 'react';
import { useT } from '../lib/i18n';

type Theme = 'light' | 'dark';
const KEY = 'adrl-theme';

const current = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f1411' : '#fbfaf7');
}

/**
 * Light/dark switch. The first visit follows the device setting (index.html
 * applies it before the page draws); once a visitor switches, their choice is kept.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current);
  const t = useT();

  // follow the device setting while the visitor hasn't chosen
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (localStorage.getItem(KEY)) return;
      const next: Theme = media.matches ? 'dark' : 'light';
      apply(next);
      setTheme(next);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    apply(next);
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // private browsing: the switch still works for this visit
    }
  };

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={dark ? t('Mudar para o tema claro', 'Switch to light theme') : t('Mudar para o tema escuro', 'Switch to dark theme')}
      title={dark ? t('Tema claro', 'Light theme') : t('Tema escuro', 'Dark theme')}
    >
      {dark ? (
        // sun: shown in dark mode, switches to light
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // moon: shown in light mode, switches to dark
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
        </svg>
      )}
    </button>
  );
}
