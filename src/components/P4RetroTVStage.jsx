"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import { useNexus } from '@/context/NexusContext';
import { NAV_ITEMS } from '@/data/portfolioData';
import { Tv, Volume2, VolumeX, SkipForward, Disc, Radio } from 'lucide-react';

const BASE_CHANNELS = [
  { num: 1, title: 'NEXUS CORE // KERNEL', subtitle: 'SYSTEM INITIALIZATION & TELEMETRY' },
  { num: 2, title: 'C++ GRAPHICS // SHADERS', subtitle: 'OPENGL VERTEX PIPELINE ACTIVE' },
  { num: 3, title: 'REACT // APPARATUS', subtitle: 'DYNAMIC SSR RUNTIME SYNCED' },
  { num: 4, title: 'TACTICAL RADAR // SWEEP', subtitle: 'ATMOSPHERIC & NETWORK PROFILING' },
  { num: 5, title: 'MEMORY MATRIX // CACHE', subtitle: 'ZERO-ALLOCATION BUFFER ONLINE' },
  { num: 6, title: 'AUDIO DSP // OSCILLATOR', subtitle: 'SYNTHESIZED 8-BIT HARMONICS' },
];

const SECRET_CHANNEL = {
  num: 7,
  title: 'PERSONA OST // JUKEBOX',
  subtitle: 'OFFICIAL IN-GAME SOUNDTRACKS',
};

export default function P4RetroTVStage({ compact = false }) {
  const { hoveredMenuTab, audio, isJukeboxUnlocked, unlockJukebox, theme } = useNexus();
  const [visitedChannels, setVisitedChannels] = useState(() => new Set([1]));
  const [showToast, setShowToast] = useState(false);
  const [channelIdx, setChannelIdx] = useState(0);
  const [isFlickering, setIsFlickering] = useState(false);
  const [eqBars, setEqBars] = useState([35, 55, 75, 45, 65, 80, 50, 40]);

  const channels = isJukeboxUnlocked ? [...BASE_CHANNELS, SECRET_CHANNEL] : BASE_CHANNELS;
  const currentCh = channels[channelIdx] || channels[0];
  const isSecretCh = currentCh.num === 7;
  const currentTrack = sound.tracks[audio.currentTrackIdx] || sound.tracks[0];
  const hoveredNav = hoveredMenuTab ? NAV_ITEMS.find((item) => item.id === hoveredMenuTab) : null;

  // Dynamic real-time Audio Spectrum Visualizer
  useEffect(() => {
    if (!audio.isPlaying || !isSecretCh) return;
    let animId;
    const updateVisualizer = () => {
      const freq = sound.getFrequencyData();
      setEqBars(
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const val = freq[i] || 0;
          if (val > 0) return Math.max(18, Math.min(100, val * 0.52));
          return 25 + ((Math.sin(Date.now() * 0.007 + i * 0.9) + 1) * 0.5) * 65;
        })
      );
      animId = requestAnimationFrame(updateVisualizer);
    };
    animId = requestAnimationFrame(updateVisualizer);
    return () => cancelAnimationFrame(animId);
  }, [audio.isPlaying, isSecretCh]);

  const flipChannel = () => {
    sound.playTVStatic();
    setIsFlickering(true);

    const nextIdx = (channelIdx + 1) % channels.length;
    const nextCh = channels[nextIdx];
    setChannelIdx(nextIdx);

    if (!isJukeboxUnlocked && nextCh.num <= 6) {
      const updated = new Set(visitedChannels);
      updated.add(nextCh.num);
      setVisitedChannels(updated);

      if (updated.size === 6) {
        setTimeout(() => {
          unlockJukebox();
          setShowToast(true);
          sound.playUnlockFanfare();
          sound.playTVStatic();
          setChannelIdx(6);
          sound.playTrack(theme.defaultTrackIdx);
          setTimeout(() => setShowToast(false), 3200);
        }, 300);
      }
    }

    if (nextCh.num === 7 && !audio.isPlaying) {
      sound.startMusic();
    }

    setTimeout(() => setIsFlickering(false), 150);
  };

  const togglePlay = (e) => {
    if (e) e.stopPropagation();
    if (!isSecretCh) {
      flipChannel();
      return;
    }
    sound.playSelect();
    sound.toggleMusic();
  };

  const handleNextTrack = (e) => {
    if (e) e.stopPropagation();
    sound.playSelect();
    sound.nextTrack();
  };

  const selectTrack = (idx, e) => {
    if (e) e.stopPropagation();
    sound.playSelect();
    sound.playTrack(idx);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    sound.playSelect();
    sound.toggleMute();
  };

  return (
    <div
      className={`relative w-full select-none will-change-transform ${
        compact ? 'max-w-md mx-auto' : 'max-w-[390px] xl:max-w-[430px]'
      }`}
    >
      {/* Twin Antennas (Desktop Full Monitor) */}
      {!compact && (
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-44 flex justify-between pointer-events-none z-0">
          <div
            className="w-1.5 h-16 origin-bottom -rotate-25 shadow-md border"
            style={{ backgroundColor: 'var(--nx-surface)', borderColor: 'var(--nx-border)' }}
          />
          <div
            className="w-1.5 h-16 origin-bottom rotate-25 shadow-md border"
            style={{ backgroundColor: 'var(--nx-surface)', borderColor: 'var(--nx-border)' }}
          />
        </div>
      )}

      {/* Outer Retro CRT Chassis */}
      <div
        className="relative border-4 px-5 sm:px-6 py-4 md:py-5 nx-panel z-10 transition-all duration-300"
        style={{
          backgroundColor: 'var(--nx-surface)',
          borderColor: 'var(--nx-border)',
          boxShadow: '10px 10px 0px var(--nx-shadow-accent)',
        }}
      >
        <div className="nx-panel-inner">
          {/* TV Screen Surround */}
          <div
            className="relative border-3 p-3 rounded-lg shadow-inner"
            style={{
              backgroundColor: 'var(--nx-surface-elevated)',
              borderColor: 'var(--nx-border)',
            }}
          >
            {/* Curved CRT Display */}
            <div
              role="button"
              tabIndex={0}
              data-cursor={isSecretCh ? (audio.isPlaying ? 'PAUSE' : 'PLAY') : 'TUNE CH'}
              onClick={isSecretCh ? togglePlay : flipChannel}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isSecretCh) togglePlay(e);
                  else flipChannel();
                }
              }}
              title={isSecretCh ? 'Click screen to Play/Pause OST' : 'Click monitor to flip channel (explore all 6 to unlock OST Jukebox)'}
              className={`relative w-full ${
                compact ? 'h-44' : 'h-52 md:h-60'
              } border-4 rounded overflow-hidden flex flex-col items-center justify-center cursor-pointer group shadow-2xl`}
              style={{
                backgroundColor: 'var(--nx-surface-deep)',
                borderColor: 'var(--nx-border)',
              }}
            >
              {/* Scanlines & CRT Glass Glow */}
              <div className="absolute inset-0 crt-scanlines z-10 opacity-45 pointer-events-none" />
              <div
                className="absolute inset-0 pointer-events-none z-10 opacity-30"
                style={{
                  background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.14), transparent 55%)',
                }}
              />

              {/* Live Menu Hover Preview Override OR Active Channel */}
              {isFlickering ? (
                <div className="absolute inset-0 rainbow-strip opacity-85 animate-pulse" />
              ) : showToast ? (
                <div className="relative z-20 text-center p-3 animate-bounce">
                  <span
                    className="font-display font-p4-display text-xl md:text-2xl block tracking-wider leading-tight"
                    style={{ color: 'var(--nx-highlight)' }}
                  >
                    ★ EASTER EGG UNLOCKED! ★
                  </span>
                  <span
                    className="font-mono text-[9px] text-white bg-black px-2 py-0.5 mt-1.5 inline-block font-black tracking-widest uppercase border"
                    style={{ borderColor: 'var(--nx-highlight)' }}
                  >
                    CH 07 // PERSONA OST JUKEBOX READY
                  </span>
                </div>
              ) : hoveredNav ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hoveredNav.id}
                    initial={{ opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className="relative z-20 text-center p-4 w-full"
                  >
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-2 font-mono text-[9px] font-black uppercase tracking-widest border border-black"
                      style={{
                        backgroundColor: 'var(--nx-accent)',
                        color: 'var(--nx-accent-contrast)',
                      }}
                    >
                      <Radio size={11} />
                      {hoveredNav.tvFeed.code} {'//'} PREVIEW
                    </div>
                    <span
                      className="font-display font-p4-display text-2xl md:text-3xl block tracking-wider leading-none"
                      style={{ color: 'var(--nx-highlight)' }}
                    >
                      {hoveredNav.tvFeed.title}
                    </span>
                    <span className="font-mono text-[9px] sm:text-[10px] text-white/90 block mt-2 tracking-widest uppercase font-bold">
                      {hoveredNav.tvFeed.subtitle}
                    </span>
                    <span
                      className="font-mono text-[8px] block mt-2 tracking-[0.2em] uppercase"
                      style={{ color: 'var(--nx-accent)' }}
                    >
                      [ {hoveredNav.tvFeed.tag} ]
                    </span>
                    <div className="w-28 h-1.5 rainbow-strip mx-auto mt-3 border border-black" />
                  </motion.div>
                </AnimatePresence>
              ) : isSecretCh ? (
                /* SECRET CHANNEL 7: Interactive Persona OST Jukebox */
                <div className="relative z-20 text-center p-2.5 w-full flex flex-col items-center justify-between h-full">
                  <div className="flex items-center justify-between w-full px-1">
                    <span
                      className="font-mono text-[8px] sm:text-[9px] px-2 py-0.5 font-black uppercase tracking-wider flex items-center gap-1 shadow"
                      style={{
                        backgroundColor: 'var(--nx-accent)',
                        color: 'var(--nx-accent-contrast)',
                      }}
                    >
                      <Disc size={11} className={audio.isPlaying ? 'animate-spin' : ''} />
                      {currentTrack.origin}
                    </span>
                    <span
                      className={`font-mono text-[8px] px-1.5 py-0.5 font-bold uppercase ${
                        audio.isPlaying ? 'bg-emerald-400 text-black' : 'bg-gray-700 text-gray-200'
                      }`}
                    >
                      {audio.isPlaying ? '● LIVE OST' : '⏸ PAUSED'}
                    </span>
                  </div>

                  <div className="my-auto py-1">
                    <span
                      className="font-display font-p4-display text-xl sm:text-2xl md:text-3xl block tracking-wider leading-none"
                      style={{ color: 'var(--nx-highlight)' }}
                    >
                      {currentTrack.title}
                    </span>
                    <span className="font-mono text-[8px] sm:text-[9px] text-gray-300 block tracking-widest uppercase mt-0.5">
                      {currentTrack.tag} · {currentTrack.bpm} BPM
                    </span>
                  </div>

                  {/* Audio Spectrum Visualizer */}
                  <div
                    className="flex items-end justify-center gap-1.5 h-9 w-48 mx-auto px-2 bg-black/75 border rounded-sm"
                    style={{ borderColor: 'var(--nx-border-accent)' }}
                  >
                    {eqBars.map((height, idx) => (
                      <div
                        key={idx}
                        className="w-3 rounded-t-xs transition-all duration-75"
                        style={{
                          height: audio.isPlaying ? `${height}%` : '15%',
                          backgroundColor: idx % 2 === 0 ? 'var(--nx-highlight)' : 'var(--nx-accent)',
                        }}
                      />
                    ))}
                  </div>

                  {/* All 4 Track Selector Pills */}
                  <div className="flex flex-wrap items-center gap-1 w-full justify-center mt-1.5 z-30">
                    {sound.tracks.map((t, idx) => {
                      const active = audio.currentTrackIdx === idx;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={(e) => selectTrack(idx, e)}
                          className="font-mono text-[7px] sm:text-[8px] px-1.5 py-0.5 border font-bold uppercase transition-all"
                          style={{
                            backgroundColor: active ? 'var(--nx-highlight)' : 'rgba(0,0,0,0.8)',
                            color: active ? 'var(--nx-highlight-ink)' : '#A1A1AA',
                            borderColor: active ? '#FFFFFF' : '#3F3F46',
                          }}
                        >
                          {t.shortTitle}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between w-full px-1 text-[8px] font-mono text-white/65 mt-1">
                    <span>[CLICK SCREEN: {audio.isPlaying ? 'PAUSE' : 'PLAY'}]</span>
                    <button
                      type="button"
                      onClick={handleNextTrack}
                      className="hover:text-white flex items-center gap-0.5 font-bold uppercase"
                      style={{ color: 'var(--nx-highlight)' }}
                    >
                      <SkipForward size={10} /> NEXT
                    </button>
                  </div>
                </div>
              ) : (
                /* Standard Telemetry Feeds (Channels 1–6) */
                <div className="relative z-20 text-center p-3">
                  <div
                    className="w-10 h-10 mx-auto mb-2 border-2 border-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
                    style={{
                      backgroundColor: 'var(--nx-highlight)',
                      color: 'var(--nx-highlight-ink)',
                    }}
                  >
                    <Tv size={22} />
                  </div>

                  <span
                    className="font-display font-p4-display text-2xl md:text-3xl block tracking-wider leading-none"
                    style={{ color: 'var(--nx-highlight)' }}
                  >
                    {currentCh.title}
                  </span>
                  <span className="font-mono text-[9px] text-white/80 block mt-1.5 tracking-widest uppercase">
                    {currentCh.subtitle}
                  </span>

                  <div className="w-28 h-1.5 rainbow-strip mx-auto mt-3 border border-black" />
                  <span className="font-mono text-[8px] text-white/50 uppercase tracking-widest block mt-2">
                    CLICK MONITOR TO FLIP CHANNEL
                  </span>
                </div>
              )}
            </div>

            {/* Monitor Control Dials */}
            <div
              className="flex items-center justify-between mt-2.5 pt-2 border-t-2"
              style={{ borderColor: 'var(--nx-border-accent)' }}
            >
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    isSecretCh ? 'bg-emerald-400 animate-ping' : 'animate-pulse'
                  }`}
                  style={{ backgroundColor: isSecretCh ? undefined : 'var(--nx-accent)' }}
                />
                <span
                  className="font-mono text-[9px] font-bold tracking-wider"
                  style={{ color: 'var(--nx-highlight)' }}
                >
                  {hoveredNav
                    ? `PREVIEW // ${hoveredNav.tvFeed.code}`
                    : isSecretCh
                      ? 'CH 07 // REAL OST'
                      : `NEXUS CRT // FEED 0${currentCh.num}`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-cursor="CH+"
                  onClick={flipChannel}
                  title="Next Channel"
                  className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center text-[9px] font-black hover:scale-105 transition-transform shadow-sm"
                  style={{
                    backgroundColor: 'var(--nx-highlight)',
                    color: 'var(--nx-highlight-ink)',
                  }}
                >
                  CH
                </button>
                <button
                  type="button"
                  data-cursor={audio.isMuted ? 'UNMUTE' : 'MUTE'}
                  onClick={toggleMute}
                  title={audio.isMuted ? 'Unmute Volume' : 'Mute Volume'}
                  className="w-6 h-6 rounded-full bg-white border-2 border-black flex items-center justify-center text-[9px] font-black text-black hover:scale-105 transition-transform shadow-sm"
                >
                  {audio.isMuted ? <VolumeX size={11} /> : <Volume2 size={11} />}
                </button>
              </div>
            </div>
          </div>

          {/* Discovery Progress Indicator */}
          <div
            className="mt-2.5 flex items-center justify-between text-[10px] font-mono"
            style={{ color: 'var(--nx-highlight)' }}
          >
            <span>
              {isJukeboxUnlocked
                ? '★ CH 07 OST JUKEBOX UNLOCKED'
                : `DISCOVERY: ${visitedChannels.size}/6 CHANNELS`}
            </span>
            <span
              className={`px-2 py-0.5 font-bold ${
                isSecretCh && audio.isPlaying ? 'bg-emerald-400 text-black animate-pulse' : ''
              }`}
              style={
                isSecretCh && audio.isPlaying
                  ? undefined
                  : {
                      backgroundColor: 'var(--nx-highlight)',
                      color: 'var(--nx-highlight-ink)',
                    }
              }
            >
              {isSecretCh ? (audio.isPlaying ? 'AUDIO ON' : 'PAUSED') : 'SIGNAL LOCK'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
