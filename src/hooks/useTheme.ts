'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { Theme } from '@/types';
import { THEMES, DEFAULT_THEME } from '@/constants';

const STORAGE_KEY = 'prismxy-theme';

interface ThemeState {
  theme: Theme;
  isLoading: boolean;
}

// One store for the whole app, so every component that calls useTheme sees the same theme.
// The saved theme lives in localStorage, which the server cannot read: the server snapshot is
// always the default theme, and React switches to the saved one right after hydration.
const SERVER_STATE: ThemeState = { theme: DEFAULT_THEME, isLoading: false };

let state: ThemeState | null = null;
const listeners = new Set<() => void>();

const findTheme = (id: string | null): Theme => THEMES.find(t => t.id === id) || DEFAULT_THEME;

const readSavedTheme = (): Theme => {
  try {
    return findTheme(localStorage.getItem(STORAGE_KEY));
  } catch {
    // localStorage can be unavailable (private mode, blocked storage).
    return DEFAULT_THEME;
  }
};

const getSnapshot = (): ThemeState => {
  if (state === null) state = { theme: readSavedTheme(), isLoading: false };
  return state;
};

const getServerSnapshot = (): ThemeState => SERVER_STATE;

const setState = (next: ThemeState) => {
  state = next;
  listeners.forEach(listener => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);

  // Pick up a theme change made in another tab.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    setState({ ...getSnapshot(), theme: findTheme(event.newValue) });
  };
  window.addEventListener('storage', onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
};

const changeThemeInStore = async (themeId: string) => {
  const theme = findTheme(themeId);
  const current = getSnapshot();

  // Don't show loading for the same theme, or start a second switch while one is running.
  if (theme.id === current.theme.id || current.isLoading) return;

  setState({ ...current, isLoading: true });

  // Add CSS transition to body
  document.body.style.transition = 'all 0.5s ease-in-out';

  // Wait for minimum 1 second
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    // Not persisted, but the theme still applies for this visit.
  }
  setState({ theme, isLoading: true });

  // Remove transition after theme change
  setTimeout(() => {
    document.body.style.transition = '';
    setState({ ...getSnapshot(), isLoading: false });
  }, 100);
};

export const useTheme = () => {
  const { theme, isLoading } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const changeTheme = useCallback((themeId: string) => changeThemeInStore(themeId), []);

  return {
    currentTheme: theme,
    themes: THEMES,
    isLoading,
    changeTheme,
  };
};
