"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import ViewHeader from './ViewHeader';
import ArsenalSimulation from './ArsenalSimulations';
import { ARSENAL_PROJECTS } from '@/data/portfolioData';
import { Cpu, Code2, Terminal, Play, Layers, CheckCircle2 } from 'lucide-react';

const PROJECT_ICONS = {
  'NEXUS-01': <Cpu size={18} />,
  'NEXUS-02': <Code2 size={18} />,
  'NEXUS-03': <Terminal size={18} />,
};

const FILTERS = ['ALL', 'SYSTEMS', 'FRONTEND', 'DATA'];

export default function P4ArsenalView({ onBack, onNavigate }) {
  const [filter, setFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState(ARSENAL_PROJECTS[0].id);
  const [inspectorTab, setInspectorTab] = useState('OVERVIEW'); // 'OVERVIEW' | 'SIMULATION'

  const filteredProjects =
    filter === 'ALL'
      ? ARSENAL_PROJECTS
      : ARSENAL_PROJECTS.filter((p) => p.filterKey === filter);

  const activeGear =
    filteredProjects.find((p) => p.id === selectedId) || filteredProjects[0] || ARSENAL_PROJECTS[0];

  return (
    <div className="w-full max-w-5xl ml-auto pb-6 will-change-transform">
      <ViewHeader
        eyebrow="NEXUS FORGE // SYSTEMS ARSENAL"
        title="ARSENAL"
        accentTitle="/ PROJECTS"
        activeTab="ARSENAL"
        onNavigate={onNavigate}
        onBack={onBack}
      />

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              data-cursor="FILTER"
              onClick={() => {
                sound.playSelect();
                setFilter(f);
              }}
              onMouseEnter={() => sound.playHover()}
              className="px-3 py-1 border-2 font-mono text-[10px] font-black uppercase tracking-widest transition-all"
              style={{
                backgroundColor: active ? 'var(--nx-surface)' : 'var(--nx-highlight)',
                color: active ? 'var(--nx-highlight)' : 'var(--nx-highlight-ink)',
                borderColor: 'var(--nx-border)',
              }}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Project Selector */}
        <div className="md:col-span-5 flex flex-col space-y-2.5 sm:space-y-3">
          {filteredProjects.map((gear) => {
            const isSelected = gear.id === activeGear.id;
            return (
              <motion.div
                key={gear.id}
                layout
                whileHover={{ x: 4 }}
                transition={{ duration: 0.16 }}
              >
                <button
                  type="button"
                  data-cursor="INSPECT"
                  onClick={() => {
                    sound.playSelect();
                    setSelectedId(gear.id);
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="w-full px-6 sm:px-7 py-3.5 sm:py-4 text-left border-3 sm:border-4 p4-skew overflow-hidden transition-colors"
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
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
                        <span style={{ color: isSelected ? 'var(--nx-accent)' : 'var(--nx-highlight-ink)' }}>
                          {PROJECT_ICONS[gear.id]}
                        </span>
                        <span className="font-mono text-[9px] sm:text-[10px] font-black uppercase tracking-widest">
                          [{gear.slot}]
                        </span>
                      </div>
                      <span className="font-display font-p4-display text-lg sm:text-xl block tracking-wider leading-snug">
                        {gear.name}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold opacity-80 flex-shrink-0">
                      {gear.id}
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Right Detail & Live Simulation Inspector */}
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
            {/* Mode Switcher Tabs inside Inspector */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-b-2 pb-2.5 mb-3.5"
              style={{ borderColor: 'var(--nx-border-accent)' }}
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  data-cursor="SPECS"
                  onClick={() => {
                    sound.playSelect();
                    setInspectorTab('OVERVIEW');
                  }}
                  className="px-2.5 py-1 border font-mono text-[10px] font-black uppercase flex items-center gap-1 transition-all nx-tag-slant"
                  style={{
                    backgroundColor:
                      inspectorTab === 'OVERVIEW' ? 'var(--nx-highlight)' : 'var(--nx-surface-elevated)',
                    color:
                      inspectorTab === 'OVERVIEW' ? 'var(--nx-highlight-ink)' : 'var(--nx-text-card)',
                    borderColor: 'var(--nx-border-accent)',
                  }}
                >
                  <Layers size={11} /> SPECS & STACK
                </button>
                <button
                  type="button"
                  data-cursor="DEMO"
                  onClick={() => {
                    sound.playSelect();
                    setInspectorTab('SIMULATION');
                  }}
                  className="px-2.5 py-1 border font-mono text-[10px] font-black uppercase flex items-center gap-1 transition-all nx-tag-slant"
                  style={{
                    backgroundColor:
                      inspectorTab === 'SIMULATION' ? 'var(--nx-accent)' : 'var(--nx-surface-elevated)',
                    color:
                      inspectorTab === 'SIMULATION' ? 'var(--nx-accent-contrast)' : 'var(--nx-text-card)',
                    borderColor: 'var(--nx-border-accent)',
                  }}
                >
                  <Play size={11} /> LIVE SIMULATION
                </button>
              </div>
              <div className="rainbow-strip w-10 sm:w-12 h-2.5 border border-white hidden sm:block" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeGear.id}-${inspectorTab}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                <div className="mb-3">
                  <span
                    className="font-mono text-[9px] sm:text-[10px] px-2.5 py-0.5 font-bold uppercase tracking-widest nx-tag-slant mb-1.5"
                    style={{
                      backgroundColor: 'var(--nx-highlight)',
                      color: 'var(--nx-highlight-ink)',
                    }}
                  >
                    {activeGear.category}
                  </span>
                  <h3 className="font-display font-p4-display text-2xl sm:text-3xl md:text-4xl text-white leading-tight">
                    {activeGear.name}
                  </h3>
                </div>

                {inspectorTab === 'SIMULATION' ? (
                  <div
                    className="p-3 sm:p-4 border-2"
                    style={{
                      backgroundColor: 'var(--nx-surface-elevated)',
                      borderColor: 'var(--nx-border-accent)',
                    }}
                  >
                    <ArsenalSimulation simType={activeGear.simType} />
                  </div>
                ) : (
                  <>
                    <p className="font-mono text-xs text-gray-300 leading-relaxed mb-4">
                      {activeGear.summary}
                    </p>

                    {/* Key Engineering Highlights */}
                    <div className="space-y-1.5 mb-4 font-mono text-[11px]">
                      {activeGear.highlights.map((hl, i) => (
                        <div key={i} className="flex items-start gap-2 text-gray-200">
                          <CheckCircle2
                            size={13}
                            className="flex-shrink-0 mt-0.5"
                            style={{ color: 'var(--nx-highlight)' }}
                          />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Combat Stats Grid */}
                    <div
                      className="border-2 p-3 mb-4"
                      style={{
                        backgroundColor: 'var(--nx-surface-elevated)',
                        borderColor: 'var(--nx-border-accent)',
                      }}
                    >
                      <span
                        className="font-mono text-[9px] uppercase tracking-widest block font-bold mb-2"
                        style={{ color: 'var(--nx-highlight)' }}
                      >
                        PROJECT ARCHITECTURE METRICS
                      </span>
                      <div className="grid grid-cols-3 gap-2 font-mono text-center">
                        {Object.entries(activeGear.stats).map(([k, v]) => (
                          <div
                            key={k}
                            className="bg-black p-1.5 sm:p-2 border"
                            style={{ borderColor: 'var(--nx-border-accent)' }}
                          >
                            <div className="text-[8px] text-gray-400">{k}</div>
                            <div
                              className="font-display font-p4-display text-lg sm:text-xl mt-0.5"
                              style={{ color: 'var(--nx-highlight)' }}
                            >
                              {v}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* System Advantage */}
                    <div
                      className="border-l-4 p-2.5 sm:p-3 mb-4 font-mono text-xs"
                      style={{
                        backgroundColor: 'var(--nx-surface-deep)',
                        borderColor: 'var(--nx-accent)',
                      }}
                    >
                      <span
                        className="font-bold block mb-0.5 text-[10px] sm:text-xs"
                        style={{ color: 'var(--nx-accent)' }}
                      >
                        SYSTEM ADVANTAGE:
                      </span>
                      <span className="text-gray-200 text-[11px] sm:text-xs">{activeGear.effect}</span>
                    </div>

                    {/* Tech Stack Badges */}
                    <div>
                      <span className="font-mono text-[9px] text-gray-400 uppercase tracking-wider block mb-2 font-bold">
                        FORGED WITH TECHNOLOGIES:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeGear.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 bg-black border text-[11px] font-mono font-bold"
                            style={{
                              borderColor: 'var(--nx-border-accent)',
                              color: 'var(--nx-highlight)',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
