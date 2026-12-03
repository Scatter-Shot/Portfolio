"use client";
import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, Volume2, VolumeX, Disc } from 'lucide-react';
import { sound } from '@/utils/soundEngine';
import { useNexus } from '@/context/NexusContext';

export default function AudioMiniDeck() {
  const { audio } = useNexus();
  const [bars, setBars] = useState([28, 60, 44, 72, 36]);
  const track = sound.tracks[audio.currentTrackIdx] || sound.tracks[0];

  useEffect(() => {
    if (!audio.isPlaying) return;
    let frameId;
    const tick = () => {
      const freq = sound.getFrequencyData();
      const next = [0, 1, 2, 3, 4].map((i) => {
        const val = freq[i] || 0;
        if (val > 0) {
          return Math.max(20, Math.min(100, val * 0.48));
        }
        // Subtle fallback pulse if analyser returns zeros before buffer warms
        return 26 + ((Math.sin(Date.now() * 0.008 + i * 1.3) + 1) * 0.5) * 62;
      });
      setBars(next);
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [audio.isPlaying]);

  return (
    <div
      className="flex items-center gap-1.5 sm:gap-2 px-2 py-0.5 border-2"
      style={{
        backgroundColor: 'var(--nx-surface)',
        color: 'var(--nx-text-card)',
        borderColor: 'var(--nx-border)',
      }}
    >
      {/* Play / Pause */}
      <button
        type="button"
        data-cursor={audio.isPlaying ? 'PAUSE' : 'PLAY'}
        onClick={() => {
          sound.playSelect();
          sound.toggleMusic();
        }}
        onMouseEnter={() => sound.playHover()}
        title={audio.isPlaying ? 'Pause OST (M)' : 'Play Persona OST (M)'}
        className="w-5 h-5 flex items-center justify-center border border-black transition-transform hover:scale-110"
        style={{
          backgroundColor: audio.isPlaying ? 'var(--nx-accent)' : 'var(--nx-highlight)',
          color: audio.isPlaying ? 'var(--nx-accent-contrast)' : 'var(--nx-highlight-ink)',
        }}
        aria-label={audio.isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
      >
        {audio.isPlaying ? <Pause size={10} /> : <Play size={10} />}
      </button>

      {/* Live Mini Visualizer */}
      <div className="flex items-end gap-0.5 h-3.5 px-0.5">
        {bars.map((h, i) => (
          <span
            key={i}
            className="w-0.5 transition-all duration-75"
            style={{
              height: audio.isPlaying ? `${h}%` : '25%',
              backgroundColor: i % 2 === 0 ? 'var(--nx-highlight)' : 'var(--nx-accent)',
            }}
          />
        ))}
      </div>

      {/* Current Track Label */}
      <div className="hidden md:flex items-center gap-1.5 max-w-[175px] truncate">
        <Disc size={11} className={audio.isPlaying ? 'animate-spin flex-shrink-0' : 'flex-shrink-0'} style={{ color: 'var(--nx-highlight)' }} />
        <span className="font-mono text-[9px] font-bold tracking-wider truncate">
          {track.shortTitle}
        </span>
      </div>

      {/* Next Track */}
      <button
        type="button"
        data-cursor="NEXT"
        onClick={() => {
          sound.playSelect();
          sound.nextTrack();
        }}
        onMouseEnter={() => sound.playHover()}
        title="Next OST Track"
        className="p-0.5 hover:opacity-80 transition-opacity"
        style={{ color: 'var(--nx-highlight)' }}
        aria-label="Next soundtrack"
      >
        <SkipForward size={12} />
      </button>

      {/* Mute Toggle */}
      <button
        type="button"
        data-cursor={audio.isMuted ? 'UNMUTE' : 'MUTE'}
        onClick={() => sound.toggleMute()}
        title={audio.isMuted ? 'Unmute Audio' : 'Mute Audio'}
        className="p-0.5 hover:opacity-80 transition-opacity"
        style={{ color: audio.isMuted ? '#EF4444' : '#D4D4D8' }}
        aria-label={audio.isMuted ? 'Unmute audio' : 'Mute audio'}
      >
        {audio.isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
      </button>
    </div>
  );
}
