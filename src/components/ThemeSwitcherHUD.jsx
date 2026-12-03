"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Command } from 'lucide-react';
import { useNexus } from '@/context/NexusContext';
import { sound } from '@/utils/soundEngine';

export default function ThemeSwitcherHUD() {
  const { themes, themeOrder, themeId, selectTheme, setIsCommandPaletteOpen } = useNexus();

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {/* Theme Selector Pill Bar */}
      <div
        className="flex items-center gap-1 p-1 border-2 p4-skew"
        style={{
          backgroundColor: 'var(--nx-surface)',
          borderColor: 'var(--nx-border)',
          boxShadow: '3px 3px 0px var(--nx-shadow)',
        }}
        role="group"
        aria-label="Color theme selector"
      >
        <div className="p4-skew-reverse flex items-center gap-1">
          <Palette
            size={12}
            className="hidden sm:block mx-1 flex-shrink-0"
            style={{ color: 'var(--nx-highlight)' }}
          />
          {themeOrder.map((id) => {
            const t = themes[id];
            const active = id === themeId;
            return (
              <button
                key={id}
                type="button"
                data-cursor="THEME"
                onClick={() => selectTheme(id)}
                onMouseEnter={() => sound.playHover()}
                title={`Switch theme: ${t.fullName} (Hotkey: T)`}
                className="relative px-1.5 sm:px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider transition-colors flex items-center gap-1"
                style={{
                  color: active ? 'var(--nx-highlight-ink)' : '#D4D4D8',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="active-theme-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0"
                    style={{ backgroundColor: 'var(--nx-highlight)' }}
                  />
                )}
                <span
                  className="relative z-10 w-2.5 h-2.5 rounded-full border border-white/75 flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)`,
                  }}
                />
                <span className="relative z-10 hidden md:inline">{t.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Command Palette Trigger */}
      <button
        type="button"
        data-cursor="CMD+K"
        onClick={() => {
          sound.playSelect();
          setIsCommandPaletteOpen(true);
        }}
        onMouseEnter={() => sound.playHover()}
        title="Open Tactical Command Palette (Ctrl+K or /)"
        className="p4-skew border-2 px-2 sm:px-2.5 py-1 transition-transform hover:-translate-y-0.5 flex items-center"
        style={{
          backgroundColor: 'var(--nx-surface)',
          color: 'var(--nx-highlight)',
          borderColor: 'var(--nx-border)',
          boxShadow: '3px 3px 0px var(--nx-shadow)',
        }}
      >
        <span className="p4-skew-reverse flex items-center gap-1 font-mono text-[9px] font-black tracking-wider">
          <Command size={11} />
          <span className="hidden sm:inline">K</span>
        </span>
      </button>
    </div>
  );
}
