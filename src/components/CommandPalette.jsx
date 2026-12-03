"use client";
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  Palette,
  Music,
  CloudSun,
  Sliders,
  X,
  CornerDownLeft,
} from 'lucide-react';
import { useNexus } from '@/context/NexusContext';
import { NAV_ITEMS, WEATHERS } from '@/data/portfolioData';
import { sound } from '@/utils/soundEngine';

export default function CommandPalette({ onNavigate, onReplayIntro }) {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    themes,
    themeOrder,
    themeId,
    selectTheme,
    weatherIdx,
    setWeatherIdx,
    scanlinesEnabled,
    setScanlinesEnabled,
    syncMusicWithTheme,
    setSyncMusicWithTheme,
    audio,
  } = useNexus();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const items = [
      {
        id: 'nav-menu',
        group: 'NAVIGATION',
        label: 'Return to Main Command Hub',
        hint: 'ESC / 0',
        icon: <Compass size={14} />,
        run: () => onNavigate('MENU'),
      },
      ...NAV_ITEMS.map((nav) => ({
        id: `nav-${nav.id}`,
        group: 'NAVIGATION',
        label: nav.label,
        hint: `KEY ${nav.keyNum}`,
        icon: <Compass size={14} />,
        run: () => onNavigate(nav.id),
      })),
      ...themeOrder.map((id) => {
        const t = themes[id];
        return {
          id: `theme-${id}`,
          group: 'THEMES',
          label: `Theme: ${t.fullName}`,
          hint: id === themeId ? 'ACTIVE' : t.code,
          icon: <Palette size={14} />,
          run: () => selectTheme(id),
        };
      }),
      ...sound.tracks.map((tr, idx) => ({
        id: `track-${tr.id}`,
        group: 'SOUNDTRACK',
        label: `Play OST: ${tr.title}`,
        hint: audio.currentTrackIdx === idx && audio.isPlaying ? 'PLAYING' : `${tr.bpm} BPM`,
        icon: <Music size={14} />,
        run: () => sound.playTrack(idx),
      })),
      ...WEATHERS.map((w, idx) => ({
        id: `weather-${w.id}`,
        group: 'ATMOSPHERE',
        label: `Environment: ${w.label} (${w.desc})`,
        hint: idx === weatherIdx ? 'ACTIVE' : 'SET',
        icon: <CloudSun size={14} />,
        run: () => setWeatherIdx(idx),
      })),
      {
        id: 'toggle-music',
        group: 'SYSTEM',
        label: audio.isPlaying ? 'Pause Soundtrack' : 'Resume / Start Soundtrack',
        hint: 'KEY M',
        icon: <Music size={14} />,
        run: () => sound.toggleMusic(),
      },
      {
        id: 'toggle-sfx',
        group: 'SYSTEM',
        label: `UI Sound Effects: ${audio.sfxEnabled ? 'ENABLED' : 'MUTED'}`,
        hint: 'TOGGLE',
        icon: <Sliders size={14} />,
        run: () => sound.toggleSfx(),
      },
      {
        id: 'toggle-scanlines',
        group: 'SYSTEM',
        label: `CRT Scanline Overlay: ${scanlinesEnabled ? 'ON' : 'OFF'}`,
        hint: 'TOGGLE',
        icon: <Sliders size={14} />,
        run: () => setScanlinesEnabled((v) => !v),
      },
      {
        id: 'toggle-sync',
        group: 'SYSTEM',
        label: `Sync OST with Theme Switch: ${syncMusicWithTheme ? 'ON' : 'OFF'}`,
        hint: 'TOGGLE',
        icon: <Sliders size={14} />,
        run: () => setSyncMusicWithTheme((v) => !v),
      },
      {
        id: 'replay-intro',
        group: 'SYSTEM',
        label: 'Replay CRT Power-On Intro Sequence',
        hint: 'BOOT',
        icon: <Sliders size={14} />,
        run: () => onReplayIntro(),
      },
    ];
    return items;
  }, [
    onNavigate,
    themeOrder,
    themes,
    themeId,
    selectTheme,
    audio.currentTrackIdx,
    audio.isPlaying,
    audio.sfxEnabled,
    weatherIdx,
    setWeatherIdx,
    scanlinesEnabled,
    setScanlinesEnabled,
    syncMusicWithTheme,
    setSyncMusicWithTheme,
    onReplayIntro,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const safeIdx = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isCommandPaletteOpen]);

  const closePalette = () => {
    setQuery('');
    setSelectedIndex(0);
    setIsCommandPaletteOpen(false);
  };

  const execute = (item) => {
    sound.playSelect();
    item.run();
    closePalette();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      sound.playBack();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      sound.playHover();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      sound.playHover();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[safeIdx]) {
      e.preventDefault();
      execute(filtered[safeIdx]);
    }
  };

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl border-4 overflow-hidden"
            style={{
              backgroundColor: 'var(--nx-surface)',
              color: 'var(--nx-text-card)',
              borderColor: 'var(--nx-highlight)',
              boxShadow: '10px 10px 0px var(--nx-accent)',
            }}
          >
            {/* Search Input Header */}
            <div
              className="flex items-center gap-2.5 px-4 py-3 border-b-2"
              style={{ borderColor: 'var(--nx-border-accent)' }}
            >
              <Search size={16} style={{ color: 'var(--nx-highlight)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type command: theme, dark hour, arsenal, music, rain..."
                className="w-full bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder:text-gray-400"
              />
              <button
                type="button"
                onClick={() => {
                  sound.playBack();
                  closePalette();
                }}
                className="p-1 text-gray-400 hover:text-white"
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-gray-400">
                  NO MATCHING DIRECTIVE FOUND
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === safeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => execute(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className="w-full px-3 py-2 flex items-center justify-between text-left border transition-colors"
                      style={{
                        backgroundColor: selected
                          ? 'var(--nx-highlight)'
                          : 'var(--nx-surface-elevated)',
                        color: selected ? 'var(--nx-highlight-ink)' : 'var(--nx-text-card)',
                        borderColor: selected ? '#FFFFFF' : 'transparent',
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="flex-shrink-0"
                          style={{
                            color: selected ? 'var(--nx-highlight-ink)' : 'var(--nx-accent)',
                          }}
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <span className="font-mono text-[8px] uppercase tracking-widest opacity-70 block">
                            {item.group}
                          </span>
                          <span className="font-mono text-xs font-bold block truncate">
                            {item.label}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-mono text-[9px] px-1.5 py-0.5 font-black flex items-center gap-1 flex-shrink-0 ml-2 border"
                        style={{
                          backgroundColor: selected ? 'var(--nx-surface)' : 'rgba(0,0,0,0.45)',
                          color: selected ? 'var(--nx-highlight)' : 'var(--nx-text-card-muted)',
                          borderColor: 'var(--nx-border-accent)',
                        }}
                      >
                        {selected && <CornerDownLeft size={9} />}
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Shortcuts Hint */}
            <div
              className="px-4 py-2 border-t flex items-center justify-between font-mono text-[9px] text-gray-400"
              style={{
                backgroundColor: 'var(--nx-surface-deep)',
                borderColor: 'var(--nx-border-accent)',
              }}
            >
              <span>[↑/↓] NAVIGATE · [ENTER] EXECUTE</span>
              <span>[ESC] CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
