"use client";
import React from 'react';
import { sound } from '@/utils/soundEngine';
import { NAV_ITEMS } from '@/data/portfolioData';

export default function ViewHeader({
  eyebrow,
  title,
  accentTitle,
  activeTab,
  onNavigate,
  onBack,
}) {
  return (
    <div className="mb-4 sm:mb-5">
      {/* Main Section Title + ESC Back */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-3 sm:border-b-4 pb-2.5 sm:pb-3"
        style={{ borderColor: 'var(--nx-border)' }}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className="w-3 sm:w-4 h-7 sm:h-9 border-2 flex-shrink-0"
            style={{
              backgroundColor: 'var(--nx-shadow-accent)',
              borderColor: 'var(--nx-border)',
            }}
          />
          <div>
            <span
              className="font-mono text-[10px] sm:text-xs font-black tracking-widest uppercase block leading-tight"
              style={{ color: 'var(--nx-text-muted)' }}
            >
              {eyebrow}
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-6xl font-display font-p4-display leading-none mt-0.5"
              style={{ color: 'var(--nx-text-main)' }}
            >
              {title}{' '}
              <span
                className="text-2xl sm:text-3xl"
                style={{ color: 'var(--nx-accent-text)' }}
              >
                {accentTitle}
              </span>
            </h2>
          </div>
        </div>

        <button
          type="button"
          data-cursor="BACK"
          onClick={() => {
            sound.playBack();
            onBack();
          }}
          onMouseEnter={() => sound.playHover()}
          className="px-5 sm:px-7 py-1.5 sm:py-2 border-3 sm:border-4 font-display font-p4-display text-base sm:text-xl p4-skew transition-all self-end sm:self-auto hover:brightness-110"
          style={{
            backgroundColor: 'var(--nx-surface)',
            color: 'var(--nx-highlight)',
            borderColor: 'var(--nx-border)',
            boxShadow: '4px 4px 0px var(--nx-shadow)',
          }}
        >
          <span className="block p4-skew-reverse font-black tracking-widest">
            ESC // HUB
          </span>
        </button>
      </div>

      {/* Quick Sub-Navigation Strip across all 5 modules */}
      {onNavigate && (
        <nav
          aria-label="Portfolio sections"
          className="flex flex-wrap items-center gap-1.5 mt-2.5"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                data-cursor="OPEN"
                onClick={() => onNavigate(item.id)}
                onMouseEnter={() => sound.playHover()}
                className="px-2.5 py-1 border-2 font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider p4-skew transition-all"
                style={{
                  backgroundColor: isCurrent ? 'var(--nx-surface)' : 'var(--nx-highlight)',
                  color: isCurrent ? 'var(--nx-highlight)' : 'var(--nx-highlight-ink)',
                  borderColor: 'var(--nx-border)',
                  boxShadow: isCurrent
                    ? '3px 3px 0px var(--nx-accent)'
                    : '2px 2px 0px var(--nx-shadow)',
                }}
              >
                <span className="p4-skew-reverse block">
                  0{item.keyNum}. {item.shortLabel}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
