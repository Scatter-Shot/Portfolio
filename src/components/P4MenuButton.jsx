"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function P4MenuButton({
  label,
  desc,
  hotkey,
  index = 0,
  onClick,
  onMouseEnter,
  onMouseLeave,
  active,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.3,
        delay: 0.05 + index * 0.055,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ scale: 1.025, x: -7 }}
      whileTap={{ scale: 0.97 }}
      className="mb-2.5"
    >
      <button
        type="button"
        data-cursor="OPEN"
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onMouseEnter}
        onBlur={onMouseLeave}
        className="group relative w-full text-right py-2.5 sm:py-3 px-5 sm:px-7 p4-skew transition-colors duration-150 border-3 sm:border-4 overflow-hidden select-none"
        style={{
          backgroundColor: active ? 'var(--nx-surface)' : 'var(--nx-highlight)',
          color: active ? 'var(--nx-highlight)' : 'var(--nx-highlight-ink)',
          borderColor: 'var(--nx-border)',
          boxShadow: active
            ? '6px 6px 0px var(--nx-shadow-accent)'
            : '5px 5px 0px var(--nx-shadow)',
        }}
      >
        {/* Left Accent Pattern Edge */}
        <div
          className="absolute top-0 bottom-0 left-0 w-2 sm:w-2.5 bg-houndstooth border-r-2"
          style={{ borderColor: 'var(--nx-border)' }}
        />

        {/* Right Chromatic Ribbon */}
        <div
          className="absolute top-0 right-0 w-2 h-full rainbow-strip-vertical border-l-2"
          style={{ borderColor: 'var(--nx-border)' }}
        />

        {/* Kinetic Hover Sweep Highlight */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, transparent 20%, var(--nx-accent) 50%, transparent 80%)',
          }}
        />

        {/* Hover / Focus Arrow + Hotkey Indicator */}
        <div className="p4-skew-reverse absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 transition-all duration-150">
          <span
            className={`font-display font-p4-display text-lg sm:text-xl transition-all duration-150 inline-block ${
              active
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
            }`}
            style={{ color: active ? 'var(--nx-highlight)' : 'var(--nx-highlight-ink)' }}
          >
            ▶
          </span>
          {hotkey && (
            <span
              className="hidden sm:inline-block font-mono text-[9px] px-1.5 py-0.5 font-black border"
              style={{
                backgroundColor: active ? 'var(--nx-accent)' : 'var(--nx-surface)',
                color: active ? 'var(--nx-accent-contrast)' : 'var(--nx-highlight)',
                borderColor: 'var(--nx-border)',
              }}
            >
              [{hotkey}]
            </span>
          )}
        </div>

        <div className="p4-skew-reverse relative z-10 pr-1.5 pl-10 sm:pl-14">
          <span className="font-display font-p4-display text-xl sm:text-2xl md:text-3xl block tracking-wider leading-none">
            {label}
          </span>
          <span
            className="font-mono text-[8px] sm:text-[9px] block tracking-widest uppercase mt-0.5 font-bold opacity-80"
            style={{
              color: active ? 'var(--nx-text-card-muted)' : 'var(--nx-highlight-ink)',
            }}
          >
            {desc}
          </span>
        </div>
      </button>
    </motion.div>
  );
}
