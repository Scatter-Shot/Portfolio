"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import ViewHeader from './ViewHeader';
import { SYSTEM_PILLARS } from '@/data/portfolioData';
import { Star, Cpu, Code2, Layers, Activity, ShieldCheck } from 'lucide-react';

const PILLAR_ICONS = {
  'PILLAR 01': <Layers size={20} />,
  'PILLAR 02': <Cpu size={20} />,
  'PILLAR 03': <Code2 size={20} />,
  'PILLAR 04': <Activity size={20} />,
};

export default function P4SocialLinksView({ onBack, onNavigate }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activePillar = SYSTEM_PILLARS[selectedIdx];

  return (
    <div className="w-full max-w-5xl ml-auto pb-6 will-change-transform">
      <ViewHeader
        eyebrow="ARCHITECTURAL PILLARS // SYSTEM MASTERY"
        title="PILLARS"
        accentTitle="/ EXPERTISE"
        activeTab="SOCIAL_LINKS"
        onNavigate={onNavigate}
        onBack={onBack}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Left: Pillar Selector Deck */}
        <div className="md:col-span-5 flex flex-col space-y-2 sm:space-y-2.5">
          {SYSTEM_PILLARS.map((p, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <motion.div
                key={p.code}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.16 }}
              >
                <button
                  type="button"
                  data-cursor="SELECT"
                  onClick={() => {
                    sound.playSelect();
                    setSelectedIdx(idx);
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="w-full px-6 sm:px-7 py-3 sm:py-3.5 text-left border-3 sm:border-4 p4-skew overflow-hidden transition-colors"
                  style={{
                    backgroundColor: isSelected ? 'var(--nx-surface)' : 'var(--nx-highlight)',
                    color: isSelected ? 'var(--nx-highlight)' : 'var(--nx-highlight-ink)',
                    borderColor: 'var(--nx-border)',
                    boxShadow: isSelected
                      ? '7px 7px 0px var(--nx-shadow-accent)'
                      : '5px 5px 0px var(--nx-shadow)',
                  }}
                >
                  <div className="p4-skew-reverse flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="p-1.5 border border-black flex-shrink-0"
                        style={{
                          backgroundColor: isSelected ? 'var(--nx-highlight)' : 'var(--nx-surface)',
                          color: isSelected ? 'var(--nx-highlight-ink)' : 'var(--nx-highlight)',
                        }}
                      >
                        {PILLAR_ICONS[p.code]}
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[9px] sm:text-[10px] font-black uppercase tracking-wider block opacity-80">
                          {p.code}
                        </span>
                        <span className="font-display font-p4-display text-base sm:text-lg block tracking-wider leading-snug">
                          {p.title}
                        </span>
                      </div>
                    </div>
                    <span
                      className="font-mono text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 border font-black flex-shrink-0 nx-tag-slant"
                      style={{
                        backgroundColor: 'var(--nx-surface-deep)',
                        color: 'var(--nx-highlight)',
                        borderColor: 'var(--nx-border-accent)',
                      }}
                    >
                      {p.mastery}%
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Right: Detailed Pillar Certificate */}
        <div
          className="md:col-span-7 border-3 sm:border-4 px-7 sm:px-9 md:px-11 py-5 sm:py-6 md:py-7 nx-panel relative transition-colors duration-300"
          style={{
            backgroundColor: 'var(--nx-surface)',
            color: 'var(--nx-text-card)',
            borderColor: 'var(--nx-border)',
            boxShadow: '7px 7px 0px var(--nx-shadow)',
          }}
        >
          <div className="nx-panel-inner">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                <div
                  className="flex flex-wrap items-start justify-between gap-2 border-b-2 pb-2.5 sm:pb-3 mb-3 sm:mb-4"
                  style={{ borderColor: 'var(--nx-border-accent)' }}
                >
                  <div className="min-w-0">
                    <span
                      className="font-mono text-[9px] sm:text-[10px] px-2.5 py-0.5 font-bold uppercase tracking-widest nx-tag-slant mb-1.5"
                      style={{
                        backgroundColor: 'var(--nx-highlight)',
                        color: 'var(--nx-highlight-ink)',
                      }}
                    >
                      {activePillar.code}
                    </span>
                    <h3 className="font-display font-p4-display text-2xl sm:text-3xl text-white leading-tight">
                      {activePillar.title}
                    </h3>
                    <span
                      className="font-mono text-[11px] sm:text-xs block mt-0.5 font-bold"
                      style={{ color: 'var(--nx-accent)' }}
                    >
                      {activePillar.discipline}
                    </span>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span
                      className="font-display font-p4-display text-xl sm:text-2xl block"
                      style={{ color: 'var(--nx-accent)' }}
                    >
                      TIER 1
                    </span>
                    <span
                      className="font-mono text-[8px] sm:text-[9px] uppercase font-bold"
                      style={{ color: 'var(--nx-highlight)' }}
                    >
                      PRODUCTION READY
                    </span>
                  </div>
                </div>

                {/* Mastery Progress Gauge */}
                <div className="mb-4">
                  <div className="flex justify-between font-mono text-[9px] uppercase mb-1">
                    <span className="text-gray-400">ARCHITECTURAL PROFICIENCY</span>
                    <span style={{ color: 'var(--nx-highlight)' }} className="font-black">
                      {activePillar.mastery} / 100
                    </span>
                  </div>
                  <div className="w-full h-2 bg-black border border-white/15 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${activePillar.mastery}%` }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full"
                      style={{ backgroundColor: 'var(--nx-accent)' }}
                    />
                  </div>
                </div>

                <div
                  className="border-l-4 p-2.5 sm:p-3.5 mb-4 font-mono text-[11px] sm:text-xs italic text-gray-200"
                  style={{
                    backgroundColor: 'var(--nx-surface-elevated)',
                    borderColor: 'var(--nx-highlight)',
                  }}
                >
                  {activePillar.quote}
                </div>

                {/* Milestones Unlocked */}
                <div className="mb-4">
                  <span
                    className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider block mb-2 font-bold"
                    style={{ color: 'var(--nx-highlight)' }}
                  >
                    VERIFIED ENGINEERING MILESTONES:
                  </span>
                  <div className="space-y-1.5 sm:space-y-2 font-mono text-[11px] sm:text-xs">
                    {activePillar.milestones.map((ms, i) => (
                      <motion.div
                        key={ms}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-2 p-2 sm:p-2.5 border"
                        style={{
                          backgroundColor: 'var(--nx-surface-deep)',
                          borderColor: 'var(--nx-border-accent)',
                        }}
                      >
                        <Star
                          size={13}
                          className="flex-shrink-0 mt-0.5"
                          style={{ color: 'var(--nx-highlight)' }}
                        />
                        <span className="text-gray-200">{ms}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Architecture Pattern Signature */}
                <div
                  className="pt-3 border-t flex items-center justify-between font-mono text-[9px] sm:text-[10px]"
                  style={{ borderColor: 'var(--nx-border-accent)' }}
                >
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <ShieldCheck size={12} style={{ color: 'var(--nx-accent)' }} />
                    CORE PATTERN:
                  </span>
                  <span className="font-black" style={{ color: 'var(--nx-highlight)' }}>
                    {activePillar.pattern}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
