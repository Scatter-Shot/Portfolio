"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import SocialStatsRadar from './SocialStatsRadar';
import ViewHeader from './ViewHeader';
import { DISCIPLINES, COMBAT_STATS } from '@/data/portfolioData';
import { Zap, User, Terminal, Copy, Check } from 'lucide-react';

export default function P4StatusView({ onBack, onNavigate }) {
  const [selectedDisc, setSelectedDisc] = useState(0);
  const [copiedBio, setCopiedBio] = useState(false);

  const handleCopyBio = () => {
    sound.playSelect();
    const summary =
      'Varun Kumar Kaushik — CSE 2nd Year @ ABES Engineering College. Systems & Frontend Architect building C++ game engines (OpenGL/GLSL) and kinetic React/Next.js web experiences.';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopiedBio(true);
    setTimeout(() => setCopiedBio(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl ml-auto pb-6 will-change-transform">
      <ViewHeader
        eyebrow="NEXUS PROTOCOL // OPERATIVE DOSSIER"
        title="STATUS"
        accentTitle="/ LEVEL 99"
        activeTab="STATUS"
        onNavigate={onNavigate}
        onBack={onBack}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Column: Engineer ID Card & Interactive Discipline Matrix */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main ID Card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="border-3 sm:border-4 px-7 sm:px-9 md:px-10 py-5 sm:py-6 nx-panel transition-colors duration-300"
              style={{
                backgroundColor: 'var(--nx-surface)',
                color: 'var(--nx-highlight)',
                borderColor: 'var(--nx-border)',
                boxShadow: '7px 7px 0px var(--nx-shadow-accent)',
              }}
            >
              <div className="nx-panel-inner">
                <div
                  className="flex justify-between items-center border-b-2 pb-2 mb-3 gap-2"
                  style={{ borderColor: 'var(--nx-border-accent)' }}
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-white min-w-0">
                    <User size={15} style={{ color: 'var(--nx-accent)' }} className="flex-shrink-0" />
                    <span className="truncate">ABES ENGINEERING COLLEGE // CSE</span>
                  </div>
                  <span
                    className="font-mono text-[9px] sm:text-[10px] px-2 py-0.5 font-black flex-shrink-0 nx-tag-slant"
                    style={{
                      backgroundColor: 'var(--nx-highlight)',
                      color: 'var(--nx-highlight-ink)',
                    }}
                  >
                    2ND YEAR
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display font-p4-display text-3xl sm:text-4xl text-white tracking-wider leading-tight">
                      VARUN KUMAR KAUSHIK
                    </h3>
                    <p className="font-mono text-xs text-gray-300 mt-1 mb-3">
                      SYSTEMS ARCHITECT // FRONTEND SPECIALIST
                    </p>
                  </div>
                  <button
                    type="button"
                    data-cursor="COPY"
                    onClick={handleCopyBio}
                    className="px-2.5 py-1 border font-mono text-[9px] font-black uppercase flex items-center gap-1 transition-all flex-shrink-0 nx-tag-slant"
                    style={{
                      backgroundColor: copiedBio ? '#10B981' : 'var(--nx-surface-elevated)',
                      color: copiedBio ? '#000000' : 'var(--nx-highlight)',
                      borderColor: 'var(--nx-border-accent)',
                    }}
                  >
                    {copiedBio ? <Check size={11} /> : <Copy size={11} />}
                    {copiedBio ? 'COPIED' : 'COPY BIO'}
                  </button>
                </div>

                <p
                  className="font-mono text-xs text-gray-200 leading-relaxed p-3 border-l-4 mb-4"
                  style={{
                    backgroundColor: 'var(--nx-surface-elevated)',
                    borderColor: 'var(--nx-highlight)',
                  }}
                >
                  Specialized in building high-performance C++ game architectures and reactive,
                  animated frontend web platforms. Blends deep computational theory with playful,
                  tactile user experiences.
                </p>

                <div
                  className="border-t pt-3 space-y-1.5 font-mono text-xs"
                  style={{ borderColor: 'var(--nx-border-accent)' }}
                >
                  <div className="flex justify-between gap-3">
                    <span className="text-gray-400 flex-shrink-0">PRIMARY FOCUS:</span>
                    <span className="font-bold text-right" style={{ color: 'var(--nx-highlight)' }}>
                      C++ &amp; REACT PLATFORMS
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-gray-400 flex-shrink-0">CORE COMPETENCY:</span>
                    <span className="text-white font-bold text-right">GAME ENGINES &amp; KINETIC UI</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Engineering Disciplines Matrix */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="border-3 sm:border-4 px-7 sm:px-9 md:px-10 py-4 sm:py-5 nx-panel transition-colors duration-300"
              style={{
                backgroundColor: 'var(--nx-surface)',
                borderColor: 'var(--nx-border)',
                boxShadow: '7px 7px 0px var(--nx-shadow)',
              }}
            >
              <div className="nx-panel-inner">
              <div
                className="flex items-center justify-between border-b-2 pb-2 mb-3"
                style={{ borderColor: 'var(--nx-border-accent)' }}
              >
                <div
                  className="flex items-center gap-2 font-mono text-xs font-bold uppercase"
                  style={{ color: 'var(--nx-highlight)' }}
                >
                  <Terminal size={16} style={{ color: 'var(--nx-accent)' }} />
                  <span>ENGINEERING DISCIPLINES</span>
                </div>
                <span
                  className="text-[9px] font-mono px-1.5 py-0.5 font-black"
                  style={{
                    backgroundColor: 'var(--nx-highlight)',
                    color: 'var(--nx-highlight-ink)',
                  }}
                >
                  INTERACTIVE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                {DISCIPLINES.map((d, i) => {
                  const active = selectedDisc === i;
                  return (
                    <button
                      key={d.name}
                      type="button"
                      data-cursor="INSPECT"
                      onClick={() => {
                        sound.playSelect();
                        setSelectedDisc(i);
                      }}
                      onMouseEnter={() => sound.playHover()}
                      className="text-left p-2.5 border transition-all flex flex-col justify-between"
                      style={{
                        backgroundColor: active
                          ? 'var(--nx-highlight)'
                          : 'var(--nx-surface-elevated)',
                        color: active ? 'var(--nx-highlight-ink)' : 'var(--nx-text-card)',
                        borderColor: active ? '#FFFFFF' : 'var(--nx-border-accent)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold block text-[11px] leading-tight truncate">
                          {d.name}
                        </span>
                        <span
                          className="text-[9px] font-black px-1"
                          style={{
                            backgroundColor: active ? 'var(--nx-surface)' : 'rgba(0,0,0,0.45)',
                            color: active ? 'var(--nx-highlight)' : 'var(--nx-accent)',
                          }}
                        >
                          {d.level}%
                        </span>
                      </div>
                      <span
                        className="text-[9px] font-bold block mt-0.5"
                        style={{
                          color: active ? 'var(--nx-highlight-ink)' : 'var(--nx-highlight)',
                        }}
                      >
                        {d.focus}
                      </span>
                      <span
                        className="text-[9px] block mt-1 leading-tight opacity-85"
                        style={{
                          color: active ? 'var(--nx-highlight-ink)' : 'var(--nx-text-card-muted)',
                        }}
                      >
                        {d.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Dual-Mode Radar Pentagon & Animated Attribute Bars */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-4"
        >
          <SocialStatsRadar />

          {/* Combat Attributes Gauge with Animated Progress Meters */}
          <div
            className="border-3 sm:border-4 px-7 sm:px-9 md:px-10 py-4 sm:py-5 nx-panel transition-colors duration-300"
            style={{
              backgroundColor: 'var(--nx-highlight)',
              color: 'var(--nx-highlight-ink)',
              borderColor: 'var(--nx-border)',
              boxShadow: '7px 7px 0px var(--nx-shadow)',
            }}
          >
            <div className="nx-panel-inner">
              <h4 className="font-display font-p4-display text-lg tracking-wider mb-2.5 flex items-center gap-2">
                <Zap size={17} style={{ color: 'var(--nx-accent)' }} />
                TECHNICAL PERFORMANCE ATTRIBUTES [LV. 99]
              </h4>
              <div className="space-y-1.5 font-mono text-xs">
                {COMBAT_STATS.map((st, i) => (
                  <div
                    key={st.label}
                    className="px-2.5 py-2 border border-black"
                    style={{
                      backgroundColor: 'var(--nx-surface)',
                      color: 'var(--nx-text-card)',
                    }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <div>
                        <span
                          className="font-bold block text-xs"
                          style={{ color: 'var(--nx-highlight)' }}
                        >
                          {st.label}
                        </span>
                        <span className="text-[9px] text-gray-300 block">{st.desc}</span>
                      </div>
                      <span className="font-display font-p4-display text-xl text-white ml-2 inline-block">
                        {st.val}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${st.val}%` }}
                        transition={{ duration: 0.55, delay: 0.1 + i * 0.06, ease: 'easeOut' }}
                        className="h-full"
                        style={{ backgroundColor: 'var(--nx-accent)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
