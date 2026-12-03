"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from 'react';
import { THEMES, THEME_ORDER } from '@/lib/themes';
import { WEATHERS } from '@/data/portfolioData';
import { sound } from '@/utils/soundEngine';

const NexusContext = createContext(null);

const STORAGE_THEME_KEY = 'nexus-theme-id';
const STORAGE_UNLOCKED_KEY = 'nexus-jukebox-unlocked';

// External store for SSR-safe localStorage theme sync without set-state-in-effect
const themeListeners = new Set();
let cachedThemeId = 'midnight';
let themeInitialized = false;

function initThemeFromStorage() {
  if (themeInitialized || typeof window === 'undefined') return;
  themeInitialized = true;
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved && THEMES[saved]) {
      cachedThemeId = saved;
    }
  } catch {}
}

function subscribeTheme(listener) {
  themeListeners.add(listener);
  return () => themeListeners.delete(listener);
}

function getThemeSnapshot() {
  initThemeFromStorage();
  return cachedThemeId;
}

function getThemeServerSnapshot() {
  return 'midnight';
}

function setPersistedTheme(id) {
  if (!THEMES[id]) return;
  cachedThemeId = id;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, id);
    } catch {}
  }
  themeListeners.forEach((fn) => fn());
}

// External store for jukebox unlock flag
const unlockListeners = new Set();
let cachedUnlocked = false;
let unlockInitialized = false;

function initUnlockFromStorage() {
  if (unlockInitialized || typeof window === 'undefined') return;
  unlockInitialized = true;
  try {
    cachedUnlocked = window.localStorage.getItem(STORAGE_UNLOCKED_KEY) === '1';
  } catch {}
}

function subscribeUnlock(listener) {
  unlockListeners.add(listener);
  return () => unlockListeners.delete(listener);
}

function getUnlockSnapshot() {
  initUnlockFromStorage();
  return cachedUnlocked;
}

function setPersistedUnlock(val) {
  cachedUnlocked = Boolean(val);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_UNLOCKED_KEY, cachedUnlocked ? '1' : '0');
    } catch {}
  }
  unlockListeners.forEach((fn) => fn());
}

export function NexusProvider({ children }) {
  const themeId = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);
  const isJukeboxUnlocked = useSyncExternalStore(subscribeUnlock, getUnlockSnapshot, () => false);
  const audio = useSyncExternalStore(sound.subscribe, sound.getSnapshot, sound.getSnapshot);

  const [weatherIdx, setWeatherIdx] = useState(0);
  const [scanlinesEnabled, setScanlinesEnabled] = useState(true);
  const [syncMusicWithTheme, setSyncMusicWithTheme] = useState(true);
  const [hoveredMenuTab, setHoveredMenuTab] = useState(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [themePulse, setThemePulse] = useState(false);

  const theme = THEMES[themeId] || THEMES.midnight;
  const weather = WEATHERS[weatherIdx] || WEATHERS[0];

  // Apply CSS custom properties cleanly to :root whenever theme changes
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    root.dataset.theme = theme.id;
  }, [theme]);

  const selectTheme = useCallback(
    (nextId, { silent = false } = {}) => {
      const target = THEMES[nextId];
      if (!target) return;
      if (!silent) {
        sound.playThemeSwitch();
      }
      setPersistedTheme(nextId);
      setThemePulse(true);
      setTimeout(() => setThemePulse(false), 320);

      if (syncMusicWithTheme && sound.isPlaying) {
        sound.playTrack(target.defaultTrackIdx);
      }
    },
    [syncMusicWithTheme]
  );

  const cycleTheme = useCallback(() => {
    const idx = THEME_ORDER.indexOf(themeId);
    const nextId = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    selectTheme(nextId);
  }, [themeId, selectTheme]);

  const cycleWeather = useCallback(() => {
    sound.playSelect();
    setWeatherIdx((prev) => (prev + 1) % WEATHERS.length);
  }, []);

  const unlockJukebox = useCallback(() => {
    setPersistedUnlock(true);
  }, []);

  const value = {
    themeId,
    theme,
    themes: THEMES,
    themeOrder: THEME_ORDER,
    selectTheme,
    cycleTheme,
    themePulse,
    weatherIdx,
    weather,
    setWeatherIdx,
    cycleWeather,
    scanlinesEnabled,
    setScanlinesEnabled,
    syncMusicWithTheme,
    setSyncMusicWithTheme,
    hoveredMenuTab,
    setHoveredMenuTab,
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    isJukeboxUnlocked,
    unlockJukebox,
    audio,
  };

  return <NexusContext.Provider value={value}>{children}</NexusContext.Provider>;
}

export function useNexus() {
  const ctx = useContext(NexusContext);
  if (!ctx) {
    throw new Error('useNexus must be used within NexusProvider');
  }
  return ctx;
}
