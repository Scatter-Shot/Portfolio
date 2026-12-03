"use client";
import React, { useEffect, useRef } from 'react';
import { useNexus } from '@/context/NexusContext';

export default function P4AnimatedBackground() {
  const canvasRef = useRef(null);
  const { theme, themeId, weather, scanlinesEnabled } = useNexus();

  const stateRef = useRef({ themeId, palette: theme.canvasPalette, weatherId: weather.id });

  useEffect(() => {
    stateRef.current = {
      themeId,
      palette: theme.canvasPalette,
      weatherId: weather.id,
    };
  }, [themeId, theme.canvasPalette, weather.id]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Ambient theme items (TVs, Stars, Shards, Nodes)
    const items = Array.from({ length: 28 }, (_, i) => ({
      kind: i % 3 === 0 ? 'primary' : i % 3 === 1 ? 'star' : 'dot',
      x: Math.random() * width,
      y: Math.random() * height,
      size: i % 3 === 0 ? Math.random() * 18 + 22 : Math.random() * 10 + 9,
      speedY: Math.random() * 0.48 + 0.22,
      speedX: (Math.random() - 0.5) * 0.35,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.016,
      opacity: Math.random() * 0.4 + 0.22,
      pulse: Math.random() * Math.PI * 2,
    }));

    // Weather particles (Raindrops, Fog bands, Clouds)
    const raindrops = Array.from({ length: 70 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: Math.random() * 18 + 12,
      speed: Math.random() * 9 + 11,
      opacity: Math.random() * 0.35 + 0.18,
    }));

    const fogBands = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random() * width,
      y: (height / 5) * i + 40,
      w: Math.random() * 340 + 260,
      h: Math.random() * 55 + 45,
      speed: (i % 2 === 0 ? 1 : -1) * (0.25 + Math.random() * 0.3),
    }));

    const drawStar = (cx, cy, spikes, outerRadius, innerRadius) => {
      let rot = (Math.PI / 2) * 3;
      const step = Math.PI / spikes;
      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
        rot += step;
        ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
    };

    const drawTV = (size) => {
      const w = size;
      const h = size * 0.75;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 4);
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-w / 2 + w * 0.08, -h / 2 + h * 0.14, w * 0.68, h * 0.72, 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-w * 0.15, -h / 2);
      ctx.lineTo(-w * 0.35, -h / 2 - h * 0.38);
      ctx.moveTo(w * 0.15, -h / 2);
      ctx.lineTo(w * 0.35, -h / 2 - h * 0.38);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w / 2 - w * 0.12, -h / 2 + h * 0.32, 2, 0, Math.PI * 2);
      ctx.arc(w / 2 - w * 0.12, -h / 2 + h * 0.62, 2, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawHexagon = (r) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    };

    let tick = 0;

    const render = () => {
      tick += 0.02;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const { themeId: curTheme, palette, weatherId } = stateRef.current;
      ctx.clearRect(0, 0, width, height);

      const offsetX = (mouseX / width - 0.5) * 24;
      const offsetY = (mouseY / height - 0.5) * 24;

      // Theme-specific base layers (e.g. Dark Hour liquid waves / Terminal radar sweep)
      if (curTheme === 'darkhour') {
        const waveColors = [
          'rgba(46, 232, 255, 0.22)',
          'rgba(22, 125, 255, 0.28)',
          'rgba(255, 255, 255, 0.12)',
        ];
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.fillStyle = waveColors[i];
          const baseH = 55 + i * 32;
          const speed = tick * (0.9 + i * 0.35);
          const freq = 0.0032 - i * 0.0005;
          ctx.moveTo(0, height);
          for (let x = 0; x <= width; x += 24) {
            const y =
              height -
              baseH +
              Math.sin(x * freq + speed) * (18 + i * 7) +
              Math.cos(x * 0.002 + speed * 0.5) * 10;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();
        }
      } else if (curTheme === 'velvet') {
        // Sweeping radar scan line
        const scanY = ((tick * 48) % (height + 120)) - 60;
        const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 8);
        grad.addColorStop(0, 'rgba(0, 255, 163, 0)');
        grad.addColorStop(1, 'rgba(0, 255, 163, 0.12)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 40, width, 48);
      }

      // Floating theme motifs
      items.forEach((item) => {
        item.y -= item.speedY;
        item.x += item.speedX;
        item.rotation += item.rotationSpeed;
        item.pulse += 0.035;

        if (item.y < -50) {
          item.y = height + 40;
          item.x = Math.random() * width;
        }
        if (item.x < -50) item.x = width + 40;
        if (item.x > width + 50) item.x = -40;

        ctx.save();
        ctx.translate(item.x + offsetX * 0.55, item.y + offsetY * 0.55);
        ctx.rotate(item.rotation);
        ctx.globalAlpha = item.opacity + Math.sin(item.pulse) * 0.08;

        if (curTheme === 'midnight') {
          if (item.kind === 'primary') {
            ctx.strokeStyle = palette.primary;
            ctx.fillStyle = palette.primary;
            ctx.lineWidth = 2;
            drawTV(item.size);
          } else if (item.kind === 'star') {
            ctx.fillStyle = palette.accent;
            ctx.strokeStyle = palette.primary;
            ctx.lineWidth = 1.5;
            drawStar(0, 0, 4, item.size, item.size * 0.4);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillStyle = palette.primary;
            ctx.beginPath();
            ctx.arc(0, 0, item.size * 0.34, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (curTheme === 'darkhour') {
          if (item.kind === 'primary') {
            ctx.strokeStyle = palette.primary;
            ctx.lineWidth = 1.5;
            drawStar(0, 0, 4, item.size * 0.55, item.size * 0.18);
            ctx.stroke();
          } else {
            ctx.fillStyle = item.kind === 'star' ? palette.primary : palette.highlight;
            ctx.shadowColor = palette.primary;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(0, 0, item.size * 0.22, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        } else if (curTheme === 'phantom') {
          if (item.kind === 'primary') {
            ctx.fillStyle = palette.primary;
            ctx.strokeStyle = palette.highlight;
            ctx.lineWidth = 1.5;
            drawStar(0, 0, 5, item.size * 0.68, item.size * 0.3);
            ctx.fill();
            ctx.stroke();
          } else if (item.kind === 'star') {
            ctx.fillStyle = palette.accent;
            ctx.strokeStyle = palette.primary;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, -item.size * 0.6);
            ctx.lineTo(item.size * 0.5, 0);
            ctx.lineTo(0, item.size * 0.6);
            ctx.lineTo(-item.size * 0.5, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillStyle = palette.primary;
            ctx.fillRect(-item.size * 0.25, -item.size * 0.25, item.size * 0.5, item.size * 0.5);
          }
        } else {
          // velvet / terminal
          if (item.kind === 'primary') {
            ctx.strokeStyle = palette.primary;
            ctx.lineWidth = 1.4;
            drawHexagon(item.size * 0.55);
          } else {
            ctx.fillStyle = item.kind === 'star' ? palette.accent : palette.primary;
            ctx.beginPath();
            ctx.arc(0, 0, item.size * 0.22, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      });

      // Live Weather Atmospheric Effects!
      if (weatherId === 'RAINY') {
        ctx.save();
        ctx.strokeStyle = palette.rain;
        ctx.lineWidth = 1.5;
        raindrops.forEach((r) => {
          r.y += r.speed;
          r.x -= r.speed * 0.22;
          if (r.y > height + 20) {
            r.y = -20;
            r.x = Math.random() * (width + 150);
          }
          if (r.x < -30) r.x = width + 20;
          ctx.globalAlpha = r.opacity;
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x + 3.5, r.y - r.len);
          ctx.stroke();
        });
        ctx.restore();
      } else if (weatherId === 'FOGGY' || weatherId === 'CLOUDY') {
        ctx.save();
        fogBands.forEach((b, idx) => {
          b.x += b.speed;
          if (b.x > width + b.w) b.x = -b.w;
          if (b.x < -b.w) b.x = width + b.w;
          ctx.fillStyle = palette.fog;
          ctx.globalAlpha = weatherId === 'FOGGY' ? 0.65 : 0.35;
          ctx.beginPath();
          ctx.roundRect(b.x, b.y + Math.sin(tick + idx) * 8, b.w, b.h, 30);
          ctx.fill();
        });
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-300"
      style={{ backgroundColor: 'var(--nx-bg)' }}
    >
      {/* 1. Theme-specific pattern backdrop */}
      {themeId === 'midnight' && (
        <div
          className="absolute inset-0 opacity-12"
          style={{
            backgroundImage: 'radial-gradient(#0c0b05 2px, transparent 2px)',
            backgroundSize: '20px 20px',
          }}
        />
      )}

      {themeId === 'darkhour' && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 26%, rgba(46, 232, 255, 0.26) 0%, rgba(20, 96, 224, 0.55) 36%, rgba(11, 61, 158, 0.88) 72%, #062566 100%)',
          }}
        />
      )}

      {themeId === 'phantom' && (
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'radial-gradient(#0A0A0D 2.5px, transparent 2.5px)',
            backgroundSize: '18px 18px',
          }}
        />
      )}

      {themeId === 'velvet' && (
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,255,163,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,163,0.14) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      )}

      {/* 2. Giant Kinetic Watermark Typography */}
      <div
        className="absolute -bottom-8 right-[-4%] font-p4-display text-[15vw] md:text-[12vw] leading-none pointer-events-none opacity-[0.07] whitespace-nowrap"
        style={{ color: 'var(--nx-text-main)' }}
      >
        NEXUS // V7.0
      </div>

      {/* 3. Rotating Concentric Target / Astrolabe Rings (Bottom-Left) */}
      <div className="absolute -left-28 -bottom-28 w-[540px] h-[540px] pointer-events-none opacity-20">
        <div
          className="w-full h-full rounded-full border-[20px] flex items-center justify-center animate-spin-slow"
          style={{ borderColor: 'var(--nx-border)' }}
        >
          <div
            className="w-[370px] h-[370px] rounded-full border-[12px] border-dashed flex items-center justify-center animate-spin-reverse-slow"
            style={{ borderColor: 'var(--nx-accent)' }}
          >
            <div
              className="w-[210px] h-[210px] rounded-full border-[10px]"
              style={{ borderColor: 'var(--nx-border)' }}
            />
          </div>
        </div>
      </div>

      {/* 4. Floating HiDPI Animated Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      {/* 5. Top-Right Diagonal Accent Ribbon */}
      <div
        className={`absolute -top-16 right-[-5%] w-[85vw] md:w-[55vw] h-20 border-y-4 transform -rotate-12 shadow-xl opacity-85 z-20 ${
          themeId === 'midnight' ? 'bg-houndstooth' : ''
        }`}
        style={{
          borderColor: 'var(--nx-border)',
          backgroundColor: themeId === 'midnight' ? undefined : 'var(--nx-surface)',
        }}
      />

      {/* 6. Optional Subtle Global CRT Scanline Veil */}
      {scanlinesEnabled && (
        <div className="absolute inset-0 crt-scanlines opacity-[0.14] pointer-events-none z-20" />
      )}

      {/* 7. Bottom Chromatic Strip Accent */}
      <div className="absolute bottom-0 inset-x-0 h-1.5 rainbow-strip z-20" />
    </div>
  );
}
