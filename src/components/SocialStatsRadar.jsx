"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import { RADAR_MODES } from '@/data/portfolioData';

export default function SocialStatsRadar() {
  const [mode, setMode] = useState('persona');
  const [activeStat, setActiveStat] = useState(0);

  const currentMode = RADAR_MODES[mode];
  const stats = currentMode.stats;
  const selected = stats[activeStat] || stats[0];

  const size = 290;
  const center = size / 2;
  const radius = 84;
  const labelRadius = 116;

  const getCoordinates = (angleDeg, r) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
    };
  };

  const valuePoints = stats
    .map((s) => {
      const r = (s.value / 100) * radius;
      const { x, y } = getCoordinates(s.angle, r);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div
      className="border-4 px-7 sm:px-9 md:px-10 py-4 sm:py-5 nx-panel relative select-none transition-colors duration-300"
      style={{
        backgroundColor: 'var(--nx-surface)',
        color: 'var(--nx-highlight)',
        borderColor: 'var(--nx-border)',
        boxShadow: '6px 6px 0px var(--nx-shadow)',
      }}
    >
      <div className="nx-panel-inner">
        {/* Header Ribbon + Mode Switcher */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b-2 pb-2 mb-3 sm:mb-4"
          style={{ borderColor: 'var(--nx-border-accent)' }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rotate-45 border border-black"
              style={{ backgroundColor: 'var(--nx-highlight)' }}
            />
            <h4 className="font-display font-p4-display text-base sm:text-xl text-white tracking-wider">
              {currentMode.title}
            </h4>
          </div>

          <div className="flex items-center gap-1">
            {['persona', 'engineering'].map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  data-cursor="MODE"
                  onClick={() => {
                    sound.playSelect();
                    setMode(m);
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="font-mono text-[8px] sm:text-[9px] px-2 py-0.5 border font-black uppercase tracking-wider transition-all"
                  style={{
                    backgroundColor: active ? 'var(--nx-highlight)' : 'rgba(0,0,0,0.5)',
                    color: active ? 'var(--nx-highlight-ink)' : 'var(--nx-text-card-muted)',
                    borderColor: active ? '#FFFFFF' : 'var(--nx-border-accent)',
                  }}
                >
                  {m === 'persona' ? 'PERSONA' : 'STACK'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          {/* Interactive Pentagon Diagram */}
          <div className="relative flex items-center justify-center p-1">
            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="w-full max-w-[235px] sm:max-w-[260px] h-auto overflow-visible"
            >
              {/* Concentric Grid Lines */}
              {[0.25, 0.5, 0.75, 1].map((scale, i) => {
                const pts = stats
                  .map((s) => {
                    const { x, y } = getCoordinates(s.angle, radius * scale);
                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <polygon
                    key={i}
                    points={pts}
                    fill={i === 3 ? 'rgba(255, 255, 255, 0.04)' : 'none'}
                    stroke="var(--nx-border-accent)"
                    strokeWidth="1"
                    strokeDasharray={i < 3 ? '3 3' : 'none'}
                  />
                );
              })}

              {/* Radial Axis Lines + Vertex Labels */}
              {stats.map((s, i) => {
                const { x, y } = getCoordinates(s.angle, radius);
                const labelPos = getCoordinates(s.angle, labelRadius);
                const isSelected = activeStat === i;
                return (
                  <g key={s.name}>
                    <line
                      x1={center}
                      y1={center}
                      x2={x}
                      y2={y}
                      stroke="var(--nx-border-accent)"
                      strokeWidth="1"
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      onClick={() => {
                        sound.playSelect();
                        setActiveStat(i);
                      }}
                      className="cursor-pointer font-mono text-[8.5px] font-black tracking-wider uppercase"
                      style={{
                        fill: isSelected ? 'var(--nx-accent)' : 'var(--nx-text-card-muted)',
                      }}
                    >
                      {s.name}
                    </text>
                  </g>
                );
              })}

              {/* Smoothly Morphing Animated Stat Fill Area */}
              <motion.polygon
                initial={false}
                animate={{ points: valuePoints }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                fill="var(--nx-glow)"
                stroke="var(--nx-highlight)"
                strokeWidth="2.5"
                style={{ filter: 'drop-shadow(0 0 10px var(--nx-glow))' }}
              />

              {/* Interactive Corner Nodes */}
              {stats.map((s, i) => {
                const { x, y } = getCoordinates(s.angle, (s.value / 100) * radius);
                const isSelected = activeStat === i;
                return (
                  <motion.circle
                    key={i}
                    initial={false}
                    animate={{ cx: x, cy: y, r: isSelected ? 6.5 : 4.2 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    fill={isSelected ? '#FFFFFF' : 'var(--nx-shadow-accent)'}
                    stroke="#0c0b05"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() => {
                      sound.playSelect();
                      setActiveStat(i);
                    }}
                    onMouseEnter={() => sound.playHover()}
                  />
                );
              })}
            </svg>
          </div>

          {/* Stat Description Card */}
          <div
            className="border-2 p-3 sm:p-4"
            style={{
              backgroundColor: 'var(--nx-surface-elevated)',
              borderColor: 'var(--nx-border-accent)',
            }}
          >
            <div className="flex justify-between items-center mb-1 gap-2">
              <span
                className="font-display font-p4-display text-xl sm:text-2xl tracking-wider inline-block"
                style={{ color: 'var(--nx-highlight)' }}
              >
                {selected.name}
              </span>
              <span
                className="font-mono text-[9px] sm:text-[10px] text-white bg-black px-2 py-0.5 border font-bold flex-shrink-0"
                style={{ borderColor: 'var(--nx-border-accent)' }}
              >
                {selected.rank}
              </span>
            </div>

            {/* Value Meter */}
            <div className="w-full h-1.5 bg-black/70 my-2 overflow-hidden border border-white/10">
              <motion.div
                initial={false}
                animate={{ width: `${selected.value}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
                style={{ backgroundColor: 'var(--nx-accent)' }}
              />
            </div>

            <p className="font-mono text-[11px] sm:text-xs text-gray-200 leading-relaxed mt-2 mb-3">
              {selected.desc}
            </p>

            {/* Quick Stat Buttons */}
            <div
              className="grid grid-cols-5 gap-1 pt-2 border-t font-mono text-[9px] text-center"
              style={{ borderColor: 'var(--nx-border-accent)' }}
            >
              {stats.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => {
                    sound.playSelect();
                    setActiveStat(i);
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="py-1 border font-bold transition-all"
                  style={{
                    backgroundColor: activeStat === i ? 'var(--nx-highlight)' : '#000000',
                    color: activeStat === i ? 'var(--nx-highlight-ink)' : 'var(--nx-highlight)',
                    borderColor: activeStat === i ? '#FFFFFF' : 'var(--nx-border-accent)',
                  }}
                >
                  {s.name.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
