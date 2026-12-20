/**
 * Dual Appearance Controller (Light Technical / macOS Slate Dark):
 * - Defaults to Light Technical Mode unless user has saved a preference
 * - Syncs documentElement[data-theme], localStorage, <meta name="theme-color">,
 *   and header toggle button accessibility state
 */

import { showToast } from './clipboard.js';

const STORAGE_KEY = 'portfolio-theme';
const THEME_COLORS = {
  light: '#F5F5F7',
  dark: '#0D0F14',
};

function readStoredTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors in private browsing contexts
  }
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage access errors
  }
}

export function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  let currentTheme = readStoredTheme();

  const applyTheme = (theme, { persist = false, notify = false } = {}) => {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    const isDark = currentTheme === 'dark';

    if (isDark) {
      document.documentElement.dataset.theme = 'dark';
    } else {
      delete document.documentElement.dataset.theme;
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', THEME_COLORS[currentTheme]);
    }

    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
      );
      toggleBtn.setAttribute(
        'title',
        isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
      );
    }

    if (persist) saveTheme(currentTheme);
    if (notify) {
      showToast(isDark ? 'Switched to Dark Mode' : 'Switched to Light Mode');
    }
  };

  const toggleTheme = () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark', {
      persist: true,
      notify: true,
    });
  };

  applyTheme(currentTheme, { persist: false, notify: false });
  toggleBtn?.addEventListener('click', toggleTheme);

  return {
    toggleTheme,
    applyTheme,
    getTheme: () => currentTheme,
  };
}
