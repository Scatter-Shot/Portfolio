"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import { Power, Sparkles } from 'lucide-react';
import { useNexus } from '@/context/NexusContext';

export default function CRTBootScreen({ onComplete }) {
  const [phase, setPhase] = useState('STANDBY'); // 'STANDBY', 'IGNITING', 'BARS', 'REVEALING'
  const { themes, themeOrder, themeId, selectTheme, theme } = useNexus();

  const handlePowerOn = useCallback(() => {
    if (phase !== 'STANDBY') return;

    sound.playCRTBootSound();
    setPhase('IGNITING');

    setTimeout(() => setPhase('BARS'), 260);
    setTimeout(() => setPhase('REVEALING'), 620);
    setTimeout(() => onComplete(), 860);
  }, [phase, onComplete]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (phase !== 'STANDBY') return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePowerOn();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handlePowerOn]);

  return (
    <div
      onClick={handlePowerOn}
      className="fixed inset-0 z-50 overflow-hidden bg-[#060502] select-none flex items-center justify-center font-sans"
    >
      {/* 1. CRT Scanlines & Radial Vignette */}
      <div className="absolute inset-0 crt-scanlines opacity-80 pointer-events-none z-10" />
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.88) 100%)',
        }}
      />

      {/* 2. STANDBY SCREEN */}
      {phase === 'STANDBY' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex flex-col items-center justify-center p-4 sm:p-6 text-center w-full max-w-lg"
        >
          <div
            className="relative nx-panel px-7 sm:px-10 py-8 sm:py-10 w-full border-4 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--nx-surface)',
              borderColor: 'var(--nx-highlight)',
              boxShadow: '0 0 45px var(--nx-glow), 10px 10px 0px var(--nx-shadow-accent)',
            }}
          >
            <div className="nx-panel-inner flex flex-col items-center">
              {/* Standby LED & Header */}
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-2.5 h-2.5 rounded-full animate-ping"
                  style={{ backgroundColor: 'var(--nx-accent)' }}
                />
                <span
                  className="font-mono text-[10px] font-black uppercase tracking-[0.25em]"
                  style={{ color: 'var(--nx-highlight)' }}
                >
                  STANDBY MODE // CARRIER 104.5 GHz
                </span>
              </div>

              {/* Pulsing Power Button */}
              <motion.button
                type="button"
                data-cursor="BOOT"
                whileHover={{ scale: 1.08, rotate: 4 }}
                whileTap={{ scale: 0.94 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePowerOn();
                }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-black flex items-center justify-center group mb-5 transition-colors"
                style={{
                  backgroundColor: 'var(--nx-highlight)',
                  color: 'var(--nx-highlight-ink)',
                  boxShadow: '6px 6px 0px var(--nx-accent)',
                }}
                aria-label="Power on portfolio"
              >
                <Power size={38} className="group-hover:scale-110 transition-transform" />
              </motion.button>

              {/* Tactical Title */}
              <h2 className="font-display font-p4-display text-3xl sm:text-4xl text-white tracking-widest leading-none mb-2">
                NEXUS PROTOCOL
              </h2>
              <p
                className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: 'var(--nx-highlight)' }}
              >
                CLICK OR PRESS [ENTER] TO TUNE IN
              </p>

              {/* Quick Pre-Boot Theme Selector */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full mb-4 pt-3 border-t border-white/15"
              >
                <span className="font-mono text-[9px] text-gray-400 uppercase tracking-[0.2em] block mb-2 flex items-center justify-center gap-1.5">
                  <Sparkles size={11} style={{ color: 'var(--nx-accent)' }} />
                  SELECT INTERFACE THEME
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {themeOrder.map((id) => {
                    const t = themes[id];
                    const active = id === themeId;
                    return (
                      <button
                        key={id}
                        type="button"
                        data-cursor="THEME"
                        onClick={() => selectTheme(id)}
                        className="px-2 py-1.5 border text-[9px] font-mono font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                        style={{
                          backgroundColor: active ? 'var(--nx-highlight)' : 'rgba(255,255,255,0.1)',
                          color: active ? 'var(--nx-highlight-ink)' : '#F4F4F5',
                          borderColor: active ? '#FFFFFF' : 'rgba(255,255,255,0.34)',
                        }}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/70 flex-shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)`,
                          }}
                        />
                        {t.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rainbow Ribbon Footer Accent */}
              <div className="w-44 h-2 rainbow-strip border border-black mb-2.5" />

              <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">
                VARUN KUMAR KAUSHIK // {theme.fullName}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* 3. CATHODE RAY TUBE IGNITION */}
      {phase === 'IGNITING' && (
        <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
          <motion.div
            initial={{ scaleX: 0, scaleY: 0.005, opacity: 1 }}
            animate={{ scaleX: [0, 1.15, 1], scaleY: [0.005, 0.02, 1], opacity: 1 }}
            transition={{ duration: 0.26, ease: 'easeInOut' }}
            className="w-full h-full bg-white"
            style={{ boxShadow: '0 0 110px var(--nx-highlight)' }}
          />
        </div>
      )}

      {/* 4. CHROMATIC TEST BARS & SIGNAL LOCK */}
      {(phase === 'BARS' || phase === 'REVEALING') && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'REVEALING' ? 0 : 1 }}
          transition={{ duration: 0.24 }}
          className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none"
          style={{ backgroundColor: 'var(--nx-bg)' }}
        >
          <div className="w-full h-24 rainbow-strip shadow-2xl border-y-4 border-black transform -skew-y-3 flex items-center justify-center">
            <span
              className="font-display font-p4-display text-2xl sm:text-4xl px-6 py-1 border-4 border-black shadow-xl p4-skew"
              style={{
                backgroundColor: 'var(--nx-surface)',
                color: 'var(--nx-highlight)',
              }}
            >
              <span className="p4-skew-reverse block font-black tracking-widest">
                SIGNAL ACQUIRED // 104.5 GHz
              </span>
            </span>
          </div>

          <div
            className="mt-4 font-mono text-xs font-black uppercase tracking-[0.3em] px-4 py-1 border-2 border-black"
            style={{ backgroundColor: '#FFFFFF', color: '#0c0b05' }}
          >
            NEXUS ENGINE // {theme.fullName}
          </div>
        </motion.div>
      )}
    </div>
  );
}
