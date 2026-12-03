"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { sound } from '@/utils/soundEngine';
import ViewHeader from './ViewHeader';
import { useNexus } from '@/context/NexusContext';
import { Send, CheckCircle, Radio, Copy, Check } from 'lucide-react';

function LiveOscilloscope({ energy }) {
  const canvasRef = useRef(null);
  const { theme } = useNexus();
  const energyRef = useRef(energy);

  useEffect(() => {
    energyRef.current = energy;
  }, [energy]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let phase = 0;

    const render = () => {
      const w = (canvas.width = 320);
      const h = (canvas.height = 96);
      phase += 0.08 + energyRef.current * 0.05;

      ctx.clearRect(0, 0, w, h);

      // Center guide line
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Multi-harmonic wave
      const amp = 14 + energyRef.current * 14;
      ctx.strokeStyle = theme.canvasPalette.highlight;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = theme.canvasPalette.accent;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y =
          h / 2 +
          Math.sin(x * 0.045 + phase) * amp * Math.sin((x / w) * Math.PI) +
          Math.cos(x * 0.09 - phase * 1.4) * (amp * 0.35);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [theme.canvasPalette]);

  return <canvas ref={canvasRef} className="w-full h-24 block" />;
}

export default function P4SystemView({ onBack, onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [phase, setPhase] = useState('IDLE'); // 'IDLE' | 'SENDING' | 'SENT'
  const [copiedPacket, setCopiedPacket] = useState(false);

  const signalEnergy = Math.min(1, (name.length + email.length + message.length) / 90);

  const handleSubmit = (e) => {
    e.preventDefault();
    sound.playSelect();
    setPhase('SENDING');
    setTimeout(() => {
      sound.playUnlockFanfare();
      setPhase('SENT');
    }, 550);
  };

  const handleCopyPacket = () => {
    sound.playSelect();
    const packet = [
      'NEXUS PROTOCOL // SIGNAL TRANSMISSION',
      `FROM: ${name || 'Operative'}`,
      `REPLY-TO: ${email || 'N/A'}`,
      `PAYLOAD: ${message || 'N/A'}`,
    ].join('\n');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(packet).catch(() => {});
    }
    setCopiedPacket(true);
    setTimeout(() => setCopiedPacket(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl ml-auto pb-6 will-change-transform">
      <ViewHeader
        eyebrow="NEXUS COMMS RELAY // DIRECT TRANSMISSION"
        title="COMMS"
        accentTitle="/ TERMINAL"
        activeTab="SYSTEM"
        onNavigate={onNavigate}
        onBack={onBack}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Column: Live Oscilloscope Monitor */}
        <div
          className="lg:col-span-5 border-3 sm:border-4 px-7 sm:px-9 py-5 sm:py-6 nx-panel flex flex-col justify-between transition-colors duration-300"
          style={{
            backgroundColor: 'var(--nx-surface)',
            borderColor: 'var(--nx-border)',
            boxShadow: '7px 7px 0px var(--nx-shadow-accent)',
          }}
        >
          <div className="nx-panel-inner">
            <div
              className="flex items-center justify-between border-b-2 pb-2 mb-3"
              style={{ borderColor: 'var(--nx-border-accent)' }}
            >
              <div
                className="flex items-center gap-1.5 font-mono text-xs font-bold"
                style={{ color: 'var(--nx-highlight)' }}
              >
                <Radio size={15} />
                <span>COMMS OSCILLOSCOPE</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            {/* Live Oscilloscope Frame */}
            <div
              className="relative w-full h-40 sm:h-48 rounded border-2 overflow-hidden shadow-inner flex flex-col items-center justify-center p-3"
              style={{
                backgroundColor: 'var(--nx-surface-deep)',
                borderColor: 'var(--nx-border-accent)',
              }}
            >
              <div className="absolute inset-0 crt-scanlines z-10 opacity-50 pointer-events-none" />

              <div className="relative z-20 w-full flex items-center justify-center">
                <LiveOscilloscope energy={phase === 'SENDING' ? 1.4 : signalEnergy} />
              </div>

              <div
                className="relative z-20 mt-2 w-full flex justify-between items-center font-mono text-[9px]"
                style={{ color: 'var(--nx-highlight)' }}
              >
                <span>CARRIER: 104.5 GHz</span>
                <span
                  className="px-1.5 py-0.5 font-bold"
                  style={{
                    backgroundColor: 'var(--nx-highlight)',
                    color: 'var(--nx-highlight-ink)',
                  }}
                >
                  {phase === 'SENDING'
                    ? 'MODULATING...'
                    : phase === 'SENT'
                      ? 'ACK RECEIVED'
                      : signalEnergy > 0
                        ? 'INPUT DETECTED'
                        : 'CARRIER LOCKED'}
                </span>
              </div>
            </div>

            <div
              className="mt-3 p-3 border-l-4 text-gray-200 font-mono text-[10px] leading-relaxed"
              style={{
                backgroundColor: 'var(--nx-surface-elevated)',
                borderColor: 'var(--nx-highlight)',
              }}
            >
              &ldquo;Direct communication uplink to Varun Kumar Kaushik. Wave modulation responds
              live as you compose your payload.&rdquo;
            </div>
          </div>
        </div>

        {/* Right Column: Transmission Form */}
        <div
          className="lg:col-span-7 border-3 sm:border-4 px-7 sm:px-9 py-5 sm:py-6 nx-panel transition-colors duration-300"
          style={{
            backgroundColor: 'var(--nx-surface)',
            color: 'var(--nx-text-card)',
            borderColor: 'var(--nx-border)',
            boxShadow: '7px 7px 0px var(--nx-shadow)',
          }}
        >
          <div className="nx-panel-inner">
            {phase === 'SENT' ? (
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-6 sm:py-8"
              >
                <CheckCircle
                  className="mx-auto mb-3"
                  style={{
                    color: 'var(--nx-highlight)',
                    filter: 'drop-shadow(0 0 12px var(--nx-glow))',
                  }}
                  size={48}
                />
                <h3 className="font-display font-p4-display text-2xl sm:text-3xl text-white">
                  TRANSMISSION DISPATCHED!
                </h3>
                <p className="font-mono text-xs text-gray-300 mt-2 max-w-sm mx-auto leading-relaxed">
                  Payload verified and encoded for Varun Kumar Kaushik&apos;s relay log. You can
                  also copy the formatted packet below.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
                  <button
                    type="button"
                    onClick={handleCopyPacket}
                    className="px-4 py-2 font-mono text-xs font-black border-2 border-black flex items-center gap-1.5 transition-colors"
                    style={{
                      backgroundColor: copiedPacket ? '#10B981' : '#FFFFFF',
                      color: '#000000',
                    }}
                  >
                    {copiedPacket ? <Check size={14} /> : <Copy size={14} />}
                    {copiedPacket ? 'PACKET COPIED' : 'COPY PACKET'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playSelect();
                      setPhase('IDLE');
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-5 py-2 font-display font-p4-display text-base sm:text-lg tracking-wider border-2 border-black transition-colors"
                    style={{
                      backgroundColor: 'var(--nx-highlight)',
                      color: 'var(--nx-highlight-ink)',
                    }}
                  >
                    TRANSMIT ANOTHER
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-3.5">
                <div>
                  <label
                    className="block text-[9px] sm:text-[10px] font-mono mb-1 font-bold uppercase tracking-wider"
                    style={{ color: 'var(--nx-highlight)' }}
                  >
                    Sender Identifier (Your Name / Organization)
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border-2 px-3 sm:px-3.5 py-1.5 sm:py-2 text-white font-mono text-xs sm:text-sm focus:outline-none transition-all"
                    style={{
                      backgroundColor: 'var(--nx-surface-elevated)',
                      borderColor: 'var(--nx-border-accent)',
                    }}
                    placeholder="Recruiter / Collaborator / Studio"
                  />
                </div>

                <div>
                  <label
                    className="block text-[9px] sm:text-[10px] font-mono mb-1 font-bold uppercase tracking-wider"
                    style={{ color: 'var(--nx-highlight)' }}
                  >
                    Return Frequency (Your Email)
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-2 px-3 sm:px-3.5 py-1.5 sm:py-2 text-white font-mono text-xs sm:text-sm focus:outline-none transition-all"
                    style={{
                      backgroundColor: 'var(--nx-surface-elevated)',
                      borderColor: 'var(--nx-border-accent)',
                    }}
                    placeholder="contact@studio.com"
                  />
                </div>

                <div>
                  <label
                    className="block text-[9px] sm:text-[10px] font-mono mb-1 font-bold uppercase tracking-wider"
                    style={{ color: 'var(--nx-highlight)' }}
                  >
                    Payload Message (Signal Transmission)
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border-2 px-3 sm:px-3.5 py-1.5 sm:py-2 text-white font-mono text-xs sm:text-sm focus:outline-none transition-all resize-none"
                    style={{
                      backgroundColor: 'var(--nx-surface-elevated)',
                      borderColor: 'var(--nx-border-accent)',
                    }}
                    placeholder="Inquiry regarding game engine development, full-stack systems, or engineering opportunities..."
                  />
                </div>

                <button
                  type="submit"
                  data-cursor="SEND"
                  disabled={phase === 'SENDING'}
                  onMouseEnter={() => sound.playHover()}
                  className="w-full py-2.5 sm:py-3 font-display font-p4-display text-lg sm:text-xl tracking-widest hover:brightness-110 transition-all border-2 border-black flex items-center justify-center gap-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--nx-highlight)',
                    color: 'var(--nx-highlight-ink)',
                    boxShadow: '4px 4px 0px var(--nx-accent)',
                  }}
                >
                  <Send size={16} />
                  {phase === 'SENDING' ? 'MODULATING CARRIER...' : 'DISPATCH TRANSMISSION'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
