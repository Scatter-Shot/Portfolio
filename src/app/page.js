"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CustomCursor from '@/components/CustomCursor';
import P4AnimatedBackground from '@/components/P4AnimatedBackground';
import P4RetroTVStage from '@/components/P4RetroTVStage';
import P4TVStatic from '@/components/P4TVStatic';
import CRTBootScreen from '@/components/CRTBootScreen';
import WeatherWidget from '@/components/WeatherWidget';
import ThemeSwitcherHUD from '@/components/ThemeSwitcherHUD';
import AudioMiniDeck from '@/components/AudioMiniDeck';
import CommandPalette from '@/components/CommandPalette';
import P4MenuButton from '@/components/P4MenuButton';
import P4StatusView from '@/components/P4StatusView';
import P4ArsenalView from '@/components/P4ArsenalView';
import P4SocialLinksView from '@/components/P4SocialLinksView';
import HobbiesView from '@/components/HobbiesView';
import P4SystemView from '@/components/P4SystemView';
import { NAV_ITEMS } from '@/data/portfolioData';
import { useNexus } from '@/context/NexusContext';
import { sound } from '@/utils/soundEngine';
import { Tv } from 'lucide-react';

export default function Home() {
  const {
    theme,
    cycleTheme,
    setHoveredMenuTab,
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
  } = useNexus();

  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [activeTab, setActiveTab] = useState('MENU');
  const [isWiping, setIsWiping] = useState(false);
  const [focusedMenuIdx, setFocusedMenuIdx] = useState(0);
  const [showMobileTV, setShowMobileTV] = useState(false);

  const handleTabChange = useCallback(
    (newTab) => {
      if (newTab === activeTab) return;

      if (newTab === 'MENU') {
        sound.playBack();
      } else {
        sound.playSelect();
      }
      sound.playTVStatic();
      setHoveredMenuTab(null);
      setIsWiping(true);
      setActiveTab(newTab);

      setTimeout(() => {
        setIsWiping(false);
      }, 170);
    },
    [activeTab, setHoveredMenuTab]
  );

  // Global Tactical Keyboard Shortcuts
  useEffect(() => {
    const isEditableTarget = (target) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
    };

    const handleKeyDown = (e) => {
      // Cmd/Ctrl + K always toggles Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.playSelect();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      if (isCommandPaletteOpen) return;

      // '/' opens Command Palette when not typing
      if (e.key === '/' && !isEditableTarget(e.target)) {
        e.preventDefault();
        sound.playSelect();
        setIsCommandPaletteOpen(true);
        return;
      }

      const isEsc = e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27;
      if (isEsc) {
        if (document.activeElement && typeof document.activeElement.blur === 'function') {
          document.activeElement.blur();
        }
        if (activeTab !== 'MENU') {
          e.preventDefault();
          e.stopPropagation();
          handleTabChange('MENU');
        }
        return;
      }

      if (!isPoweredOn || isEditableTarget(e.target)) return;

      // Number shortcuts 0-5
      if (e.key === '0' && activeTab !== 'MENU') {
        e.preventDefault();
        handleTabChange('MENU');
        return;
      }
      const numMatch = NAV_ITEMS.find((n) => n.keyNum === e.key);
      if (numMatch) {
        e.preventDefault();
        handleTabChange(numMatch.id);
        return;
      }

      // 'T' cycles themes, 'M' toggles OST music
      if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        cycleTheme();
        return;
      }
      if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        sound.playSelect();
        sound.toggleMusic();
        return;
      }

      // Main Menu Arrow Key Navigation
      if (activeTab === 'MENU') {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          sound.playHover();
          setFocusedMenuIdx((prev) => {
            const next = (prev + 1) % NAV_ITEMS.length;
            setHoveredMenuTab(NAV_ITEMS[next].id);
            return next;
          });
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          sound.playHover();
          setFocusedMenuIdx((prev) => {
            const next = (prev - 1 + NAV_ITEMS.length) % NAV_ITEMS.length;
            setHoveredMenuTab(NAV_ITEMS[next].id);
            return next;
          });
        } else if (e.key === 'Enter' && document.activeElement === document.body) {
          e.preventDefault();
          handleTabChange(NAV_ITEMS[focusedMenuIdx].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [
    activeTab,
    isPoweredOn,
    isCommandPaletteOpen,
    focusedMenuIdx,
    handleTabChange,
    cycleTheme,
    setHoveredMenuTab,
    setIsCommandPaletteOpen,
  ]);

  return (
    <main
      className="relative w-full h-screen overflow-hidden select-none flex flex-col font-sans transition-colors duration-300"
      style={{
        backgroundColor: 'var(--nx-bg)',
        color: 'var(--nx-text-main)',
      }}
    >
      <CustomCursor />

      {/* Interactive CRT TV Power-On Opening Sequence */}
      <AnimatePresence>
        {!isPoweredOn && <CRTBootScreen onComplete={() => setIsPoweredOn(true)} />}
      </AnimatePresence>

      {/* Searchable Tactical Command Palette */}
      <CommandPalette
        onNavigate={handleTabChange}
        onReplayIntro={() => setIsPoweredOn(false)}
      />

      {/* HiDPI Multi-Theme & Weather Reactive Canvas Background */}
      <P4AnimatedBackground />

      {/* Fast Theme-Adaptive Transition Wipe */}
      <P4TVStatic isVisible={isWiping} />

      {/* Fixed Top Header HUD */}
      <header
        className="relative z-40 w-full flex-shrink-0 px-3 sm:px-6 lg:px-10 py-2 border-b-3 sm:border-b-4 flex items-center justify-between gap-2 transition-colors duration-300"
        style={{
          backgroundColor: 'var(--nx-bg)',
          borderColor: 'var(--nx-border)',
        }}
      >
        {/* Left: Clickable NEXUS Hub Badge */}
        <button
          type="button"
          data-cursor="HUB"
          onClick={() => handleTabChange('MENU')}
          className="flex items-center gap-2 sm:gap-3 min-w-0 text-left group"
        >
          <div
            className="w-8 h-8 sm:w-9 sm:h-9 border-2 flex-shrink-0 flex items-center justify-center font-display font-p4-display text-xl sm:text-2xl group-hover:scale-105 transition-transform"
            style={{
              backgroundColor: 'var(--nx-surface)',
              color: 'var(--nx-highlight)',
              borderColor: 'var(--nx-border)',
              boxShadow: '3px 3px 0px var(--nx-shadow-accent)',
            }}
          >
            ◈
          </div>
          <div className="min-w-0">
            <span
              className="font-mono text-[10px] font-black tracking-widest uppercase block leading-tight sm:hidden"
              style={{ color: 'var(--nx-text-main)' }}
            >
              NEXUS
            </span>
            <span
              className="font-mono text-xs font-black tracking-widest uppercase hidden sm:block xl:hidden leading-tight whitespace-nowrap"
              style={{ color: 'var(--nx-text-main)' }}
            >
              NEXUS {'//'} {theme.code}
            </span>
            <span
              className="font-mono text-xs font-black tracking-widest uppercase hidden xl:block leading-tight whitespace-nowrap"
              style={{ color: 'var(--nx-text-main)' }}
            >
              NEXUS PROTOCOL {'//'} {theme.code}
            </span>
            <span
              className="font-mono text-[9px] tracking-wider hidden lg:block font-bold whitespace-nowrap truncate"
              style={{ color: 'var(--nx-text-muted)' }}
            >
              VARUN KR. KAUSHIK {'//'} SYSTEMS &amp; FRONTEND ENG.
            </span>
          </div>
        </button>

        {/* Right: Theme Engine + Command Palette + Weather Telemetry */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <ThemeSwitcherHUD />
          <WeatherWidget />
        </div>
      </header>

      {/* Scrollable Main Viewport */}
      <div className="relative z-30 w-full flex-1 overflow-y-auto overflow-x-hidden flex flex-col items-center justify-start p-4 sm:px-8 md:px-12">
        <AnimatePresence mode="wait">
          {/* MAIN MENU */}
          {activeTab === 'MENU' && (
            <motion.div
              key="MENU"
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-6xl my-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center py-2 will-change-transform"
            >
              {/* Left Column: Interactive Retro TV Monitor (Desktop) */}
              <div className="hidden lg:flex lg:col-span-5 items-center justify-center">
                <P4RetroTVStage />
              </div>

              {/* Right Column: Hero Typography + Tactical Menu */}
              <div className="lg:col-span-7 flex flex-col items-center lg:items-end w-full">
                <div className="text-center lg:text-right mb-3 sm:mb-4">
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block p4-skew px-3 py-0.5 border-2 mb-1.5"
                    style={{
                      backgroundColor: 'var(--nx-surface)',
                      color: 'var(--nx-highlight)',
                      borderColor: 'var(--nx-border)',
                      boxShadow: '3px 3px 0px var(--nx-shadow-accent)',
                    }}
                  >
                    <span className="p4-skew-reverse font-mono text-[9px] sm:text-xs font-black tracking-[0.14em] sm:tracking-[0.26em] uppercase block whitespace-nowrap">
                      {theme.fullName} {'//'} TACTICAL ARCHITECT
                    </span>
                  </motion.div>

                  <h1
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-p4-display tracking-wider leading-none"
                    style={{
                      color: 'var(--nx-text-main)',
                      filter: 'drop-shadow(3px 3px 0px rgba(0,0,0,0.22))',
                    }}
                  >
                    VARUN KR.
                    <br />
                    <span
                      className="px-2.5 border-3 sm:border-4 inline-block mt-1"
                      style={{
                        backgroundColor: 'var(--nx-hero-box)',
                        color: 'var(--nx-hero-ink)',
                        borderColor: 'var(--nx-border)',
                        boxShadow: '5px 5px 0px var(--nx-shadow)',
                      }}
                    >
                      KAUSHIK
                    </span>
                  </h1>

                  <p
                    className="font-mono text-[10px] sm:text-xs font-black mt-2 tracking-wider sm:tracking-widest uppercase"
                    style={{ color: 'var(--nx-text-main)' }}
                  >
                    CSE UNDERGRAD {'//'} C++ &amp; FRONTEND ARCHITECT
                  </p>
                </div>

                {/* 5 Tactical Command Buttons */}
                <div className="w-full max-w-md flex flex-col px-1.5 sm:px-0">
                  {NAV_ITEMS.map((item, idx) => (
                    <P4MenuButton
                      key={item.id}
                      index={idx}
                      hotkey={item.keyNum}
                      label={item.label}
                      desc={item.desc}
                      active={focusedMenuIdx === idx}
                      onClick={() => handleTabChange(item.id)}
                      onMouseEnter={() => {
                        sound.playHover();
                        setFocusedMenuIdx(idx);
                        setHoveredMenuTab(item.id);
                      }}
                      onMouseLeave={() => setHoveredMenuTab(null)}
                    />
                  ))}
                </div>

                {/* Mobile & Tablet Expandable CRT Monitor Toggle */}
                <div className="w-full max-w-md lg:hidden mt-2 px-1.5 sm:px-0">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playSelect();
                      setShowMobileTV((v) => !v);
                    }}
                    className="w-full py-2 px-4 border-3 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 p4-skew"
                    style={{
                      backgroundColor: 'var(--nx-surface)',
                      color: 'var(--nx-highlight)',
                      borderColor: 'var(--nx-border)',
                      boxShadow: '4px 4px 0px var(--nx-shadow-accent)',
                    }}
                  >
                    <span className="p4-skew-reverse flex items-center gap-2">
                      <Tv size={14} />
                      {showMobileTV ? 'HIDE CRT MONITOR' : 'OPEN INTERACTIVE CRT & OST JUKEBOX'}
                    </span>
                  </button>
                  <AnimatePresence>
                    {showMobileTV && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pt-4"
                      >
                        <P4RetroTVStage compact />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {/* STATUS SCREEN */}
          {activeTab === 'STATUS' && (
            <motion.div
              key="STATUS"
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl my-auto py-2"
            >
              <P4StatusView onBack={() => handleTabChange('MENU')} onNavigate={handleTabChange} />
            </motion.div>
          )}

          {/* ARSENAL SCREEN */}
          {activeTab === 'ARSENAL' && (
            <motion.div
              key="ARSENAL"
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl my-auto py-2"
            >
              <P4ArsenalView onBack={() => handleTabChange('MENU')} onNavigate={handleTabChange} />
            </motion.div>
          )}

          {/* SYSTEM PILLARS SCREEN */}
          {activeTab === 'SOCIAL_LINKS' && (
            <motion.div
              key="SOCIAL_LINKS"
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl my-auto py-2"
            >
              <P4SocialLinksView
                onBack={() => handleTabChange('MENU')}
                onNavigate={handleTabChange}
              />
            </motion.div>
          )}

          {/* SIDE QUESTS / HOBBIES SCREEN */}
          {activeTab === 'HOBBIES' && (
            <motion.div
              key="HOBBIES"
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl my-auto py-2"
            >
              <HobbiesView onBack={() => handleTabChange('MENU')} onNavigate={handleTabChange} />
            </motion.div>
          )}

          {/* COMMS TERMINAL SCREEN */}
          {activeTab === 'SYSTEM' && (
            <motion.div
              key="SYSTEM"
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl my-auto py-2"
            >
              <P4SystemView onBack={() => handleTabChange('MENU')} onNavigate={handleTabChange} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fixed Bottom Footer with Persistent Audio Deck & Shortcuts */}
      <footer
        className="relative z-40 w-full flex-shrink-0 px-3 sm:px-6 lg:px-10 py-1.5 border-t-2 flex justify-between items-center text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider gap-2 transition-colors duration-300"
        style={{
          backgroundColor: 'var(--nx-bg)',
          color: 'var(--nx-text-main)',
          borderColor: 'var(--nx-border)',
        }}
      >
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <AudioMiniDeck />
          <span className="hidden lg:inline truncate opacity-85">
            [1-5] NAV · [T] THEME · [M] OST · [CTRL+K] PALETTE · [ESC] HUB
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <button
            type="button"
            data-cursor="BOOT"
            onClick={() => {
              sound.playSelect();
              setIsPoweredOn(false);
            }}
            className="px-2 py-0.5 border font-black transition-opacity hover:opacity-85"
            style={{
              backgroundColor: 'var(--nx-surface)',
              color: 'var(--nx-highlight)',
              borderColor: 'var(--nx-border)',
            }}
          >
            ↺ TV INTRO
          </button>
          <span className="rainbow-strip w-10 h-2 border border-black hidden sm:inline-block" />
          <span className="hidden sm:inline">NEXUS // v7.0</span>
        </div>
      </footer>
    </main>
  );
}
