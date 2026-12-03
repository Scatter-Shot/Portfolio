"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import ViewHeader from './ViewHeader';
import { HOBBIES } from '@/data/portfolioData';
import { useNexus } from '@/context/NexusContext';
import { Gamepad2, Trophy, BookOpen, Palette, Star, Cpu } from 'lucide-react';

const HOBBY_ICONS = {
  GAMING: <Gamepad2 size={22} />,
  SPORTS: <Trophy size={22} />,
  WRITING: <BookOpen size={22} />,
  CRAFTS: <Palette size={22} />,
};

const GAMELOOP_STAGES = [
  { stage: 'INPUT', ms: '0.4ms', detail: 'Zero-latency poll & key-state buffering' },
  { stage: 'PHYSICS', ms: '3.2ms', detail: 'Fixed-dt integration & spatial hashing' },
  { stage: 'COLLISION', ms: '1.8ms', detail: 'Tile AABB sweep & slope resolution' },
  { stage: 'SHADER', ms: '4.6ms', detail: 'GLSL 2D torch falloff & post-bloom' },
  { stage: 'PRESENT', ms: '1.1ms', detail: 'V-Sync locked 60+ FPS frame swap' },
];

const SPORT_SKILLS = {
  Basketball: 'Court Vision & Rapid Passing Decisions',
  Volleyball: 'Split-Second Reflex & Timing',
  Football: 'Endurance & Spatial Positioning',
  Cricket: 'Tactical Patience & Focus Under Pressure',
  Badminton: 'Agility, Footwork & Fast Wrist Recovery',
  'Table Tennis': 'Micro-Reaction Speed & Spin Prediction',
};

const LORE_EXCERPTS = [
  {
    title: 'ARCHIVE I // SYSTEMIC MAGIC',
    text: 'Every arcane law behaves like a strict compiler contract: power extracted from the cosmos demands an equal thermodynamic cost.',
  },
  {
    title: 'ARCHIVE II // CHARACTER TENSION',
    text: 'Great worlds feel inhabited because every faction carries incompatible ideals—forcing choices with real narrative weight.',
  },
];

function HobbyInteractiveLab({ type }) {
  const [stageIdx, setStageIdx] = useState(0);
  const [selectedSport, setSelectedSport] = useState('Basketball');
  const [loreIdx, setLoreIdx] = useState(0);
  const [popKey, setPopKey] = useState(0);
  const { themes, themeOrder, themeId, selectTheme } = useNexus();

  if (type === 'gameloop') {
    const active = GAMELOOP_STAGES[stageIdx];
    return (
      <div
        className="mt-4 p-3 border"
        style={{
          backgroundColor: 'var(--nx-surface-deep)',
          borderColor: 'var(--nx-border-accent)',
        }}
      >
        <div className="flex items-center justify-between font-mono text-[9px] mb-2">
          <span className="flex items-center gap-1 font-bold" style={{ color: 'var(--nx-highlight)' }}>
            <Cpu size={11} /> 16.6ms FRAME LOOP INSPECTOR
          </span>
          <span className="text-emerald-400 font-bold">{active.ms} BUDGET</span>
        </div>
        <div className="grid grid-cols-5 gap-1 mb-2">
          {GAMELOOP_STAGES.map((s, i) => (
            <button
              key={s.stage}
              type="button"
              onClick={() => {
                sound.playSelect();
                setStageIdx(i);
              }}
              className="py-1 font-mono text-[8px] font-black border transition-all"
              style={{
                backgroundColor: stageIdx === i ? 'var(--nx-highlight)' : 'var(--nx-surface)',
                color: stageIdx === i ? 'var(--nx-highlight-ink)' : 'var(--nx-text-card-muted)',
                borderColor: 'var(--nx-border-accent)',
              }}
            >
              {s.stage}
            </button>
          ))}
        </div>
        <div className="font-mono text-[10px] text-gray-200">{active.detail}</div>
      </div>
    );
  }

  if (type === 'sports') {
    return (
      <div
        className="mt-4 p-3 border"
        style={{
          backgroundColor: 'var(--nx-surface-deep)',
          borderColor: 'var(--nx-border-accent)',
        }}
      >
        <div className="font-mono text-[9px] font-bold mb-2" style={{ color: 'var(--nx-highlight)' }}>
          SELECT SPORT FOR COGNITIVE SKILL TRANSFER:
        </div>
        <div className="flex flex-wrap gap-1 mb-2">
          {Object.keys(SPORT_SKILLS).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => {
                sound.playSelect();
                setSelectedSport(sp);
              }}
              className="px-2 py-0.5 font-mono text-[9px] font-bold border transition-all"
              style={{
                backgroundColor: selectedSport === sp ? 'var(--nx-accent)' : 'var(--nx-surface)',
                color: selectedSport === sp ? 'var(--nx-accent-contrast)' : '#E4E4E7',
                borderColor: 'var(--nx-border-accent)',
              }}
            >
              {sp}
            </button>
          ))}
        </div>
        <div className="font-mono text-[10px] text-gray-200">
          <span style={{ color: 'var(--nx-highlight)' }} className="font-bold">
            {selectedSport}:
          </span>{' '}
          {SPORT_SKILLS[selectedSport]}
        </div>
      </div>
    );
  }

  if (type === 'lore') {
    const excerpt = LORE_EXCERPTS[loreIdx];
    return (
      <div
        className="mt-4 p-3 border"
        style={{
          backgroundColor: 'var(--nx-surface-deep)',
          borderColor: 'var(--nx-border-accent)',
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[9px] font-bold" style={{ color: 'var(--nx-highlight)' }}>
            {excerpt.title}
          </span>
          <button
            type="button"
            onClick={() => {
              sound.playSelect();
              setLoreIdx((i) => (i + 1) % LORE_EXCERPTS.length);
            }}
            className="px-2 py-0.5 font-mono text-[8px] font-black border"
            style={{
              backgroundColor: 'var(--nx-highlight)',
              color: 'var(--nx-highlight-ink)',
              borderColor: '#000',
            }}
          >
            NEXT FRAGMENT →
          </button>
        </div>
        <p className="font-mono text-[10px] text-gray-300 italic leading-relaxed">
          {excerpt.text}
        </p>
      </div>
    );
  }

  return (
    <div
      className="mt-4 p-3 border"
      style={{
        backgroundColor: 'var(--nx-surface-deep)',
        borderColor: 'var(--nx-border-accent)',
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[9px] font-bold" style={{ color: 'var(--nx-highlight)' }}>
          TACTILE SWATCH & SPRING PLAYGROUND
        </span>
        <motion.button
          key={popKey}
          type="button"
          initial={{ scale: 0.85, rotate: -6 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 450, damping: 14 }}
          onClick={() => {
            sound.playSelect();
            setPopKey((k) => k + 1);
          }}
          className="px-2 py-0.5 font-mono text-[8px] font-black border"
          style={{
            backgroundColor: 'var(--nx-accent)',
            color: 'var(--nx-accent-contrast)',
            borderColor: '#000',
          }}
        >
          BOUNCE SPRING!
        </motion.button>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {themeOrder.map((id) => {
          const t = themes[id];
          const active = id === themeId;
          return (
            <button
              key={id}
              type="button"
              onClick={() => selectTheme(id)}
              className="p-1.5 border font-mono text-[8px] font-black uppercase text-center transition-transform hover:scale-105"
              style={{
                backgroundColor: t.swatch[0],
                color: t.isDark && id !== 'phantom' ? '#FFFFFF' : '#000000',
                borderColor: active ? '#FFFFFF' : '#000000',
              }}
            >
              {t.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function HobbiesView({ onBack, onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeHobby = HOBBIES[activeIdx];

  return (
    <div className="w-full max-w-5xl ml-auto pb-6 select-none will-change-transform">
      <ViewHeader
        eyebrow="OPERATIVE PURSUITS // SIDE QUESTS"
        title="HOBBIES"
        accentTitle="/ INTERESTS"
        activeTab="HOBBIES"
        onNavigate={onNavigate}
        onBack={onBack}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Column: 4 Selectable Quest Cards */}
        <div className="md:col-span-5 flex flex-col space-y-2.5">
          {HOBBIES.map((h, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <motion.div
                key={h.id}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.16 }}
              >
                <button
                  type="button"
                  data-cursor="QUEST"
                  onClick={() => {
                    sound.playSelect();
                    setActiveIdx(idx);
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
                  <div className="p4-skew-reverse flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="p-1.5 rounded-sm border-2 border-black flex-shrink-0"
                        style={{
                          backgroundColor: isSelected ? 'var(--nx-highlight)' : 'var(--nx-surface)',
                          color: isSelected ? 'var(--nx-highlight-ink)' : 'var(--nx-highlight)',
                        }}
                      >
                        {HOBBY_ICONS[h.id]}
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[9px] sm:text-[10px] font-black uppercase tracking-wider block opacity-80">
                          {h.category}
                        </span>
                        <span className="font-display font-p4-display text-base sm:text-lg block tracking-wider leading-snug">
                          {h.title}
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
                      0{idx + 1}
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Right Column: Detailed Hobby Inspector Panel */}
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
                key={activeHobby.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                <div
                  className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 border-b-2 pb-3 mb-3.5"
                  style={{ borderColor: 'var(--nx-border-accent)' }}
                >
                  <div className="min-w-0 flex-1">
                    <span
                      className="font-mono text-[9px] sm:text-[10px] px-2.5 py-0.5 font-bold uppercase tracking-widest nx-tag-slant mb-1.5"
                      style={{
                        backgroundColor: 'var(--nx-highlight)',
                        color: 'var(--nx-highlight-ink)',
                      }}
                    >
                      {activeHobby.badge}
                    </span>
                    <h3 className="font-display font-p4-display text-2xl sm:text-3xl text-white leading-tight">
                      {activeHobby.title}
                    </h3>
                    <span
                      className="font-mono text-[11px] sm:text-xs block mt-1 font-bold"
                      style={{ color: 'var(--nx-accent)' }}
                    >
                      {activeHobby.category}
                    </span>
                  </div>
                  <div className="sm:text-right flex-shrink-0">
                    <span
                      className="font-mono text-[10px] px-2 py-0.5 font-black uppercase tracking-wider nx-tag-slant"
                      style={{
                        backgroundColor: 'var(--nx-accent)',
                        color: 'var(--nx-accent-contrast)',
                      }}
                    >
                      ACTIVE PURSUIT
                    </span>
                    <span
                      className="font-mono text-[9px] uppercase font-bold block mt-1"
                      style={{ color: 'var(--nx-highlight)' }}
                    >
                      {activeHobby.metric}
                    </span>
                  </div>
                </div>

                <p
                  className="font-mono text-xs sm:text-sm text-gray-200 leading-relaxed mb-4 p-3.5 border-l-4"
                  style={{
                    backgroundColor: 'var(--nx-surface-elevated)',
                    borderColor: 'var(--nx-highlight)',
                  }}
                >
                  {activeHobby.summary}
                </p>

                <div>
                  <span
                    className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider block mb-2 font-bold"
                    style={{ color: 'var(--nx-highlight)' }}
                  >
                    SPECIALIZATIONS &amp; ASSOCIATED PURSUITS:
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {activeHobby.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-black border text-xs font-mono font-bold flex items-center gap-1.5"
                        style={{
                          borderColor: 'var(--nx-border-accent)',
                          color: 'var(--nx-highlight)',
                        }}
                      >
                        <Star size={11} style={{ color: 'var(--nx-accent)' }} />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Micro-Lab per Hobby */}
                <HobbyInteractiveLab type={activeHobby.interactiveType} />

                <div
                  className="mt-4 pt-3 border-t flex items-center justify-between font-mono text-[10px] text-gray-400"
                  style={{ borderColor: 'var(--nx-border-accent)' }}
                >
                  <span>QUEST STATUS: LEVEL MAX</span>
                  <span className="font-bold" style={{ color: 'var(--nx-highlight)' }}>
                    PASSION DRIVEN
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
