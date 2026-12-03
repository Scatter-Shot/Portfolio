"use client";
import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { sound } from '@/utils/soundEngine';

function subscribePointerFine(callback) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getPointerFineSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export default function CustomCursor() {
  const isPointerFine = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isHovering = useRef(false);
  const isPressed = useRef(false);
  const isVisible = useRef(false);
  const animFrameId = useRef(null);

  useEffect(() => {
    if (!isPointerFine) return;

    const setCursorVisibility = (show) => {
      isVisible.current = show;
      const op = show ? '1' : '0';
      if (dotRef.current) dotRef.current.style.opacity = op;
      if (ringRef.current) ringRef.current.style.opacity = op;
      if (!show && labelRef.current) labelRef.current.style.opacity = '0';
    };

    const handleMouseMove = (e) => {
      if (!isVisible.current) setCursorVisibility(true);
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${e.clientX + 18}px, ${e.clientY + 18}px, 0)`;
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const interactive =
        target instanceof Element
          ? target.closest('button, a, input, textarea, [role="button"], [data-cursor]')
          : null;

      if (interactive) {
        isHovering.current = true;
        const customTag = interactive.getAttribute('data-cursor');
        if (labelRef.current) {
          if (customTag) {
            labelRef.current.textContent = customTag;
            labelRef.current.style.opacity = '1';
          } else {
            labelRef.current.style.opacity = '0';
          }
        }
        if (ringRef.current) {
          ringRef.current.style.borderColor = 'var(--nx-cursor-hover)';
          ringRef.current.style.backgroundColor = 'transparent';
        }
      } else {
        isHovering.current = false;
        if (labelRef.current) {
          labelRef.current.style.opacity = '0';
        }
        if (ringRef.current) {
          ringRef.current.style.borderColor = 'var(--nx-cursor-ring)';
          ringRef.current.style.backgroundColor = 'var(--nx-cursor-fill)';
        }
      }
    };

    const handleMouseDown = (e) => {
      isPressed.current = true;
      sound.playHover();

      const ripple = document.createElement('div');
      ripple.className = 'nx-ripple-effect';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => {
        ripple.remove();
      }, 460);
    };

    const handleMouseUp = () => {
      isPressed.current = false;
    };

    const handleMouseLeave = () => {
      setCursorVisibility(false);
    };

    const handleTouchStart = () => {
      setCursorVisibility(false);
    };

    const loop = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.28;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.28;

      if (ringRef.current) {
        const scale = isPressed.current ? 0.78 : isHovering.current ? 1.32 : 1;
        const rot = isPressed.current ? 15 : isHovering.current ? 45 : 0;
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`;
      }

      animFrameId.current = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    animFrameId.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isPointerFine]);

  if (!isPointerFine) return null;

  return (
    <>
      {/* Zero-latency Center Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 pointer-events-none z-[100] will-change-transform border opacity-0 transition-opacity duration-150"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          backgroundColor: 'var(--nx-accent)',
          borderColor: 'var(--nx-highlight)',
        }}
      />

      {/* Trailing Tactical Reticle (Hollow on hover so button labels stay crystal clear) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-6 h-6 border-2 pointer-events-none z-[99] will-change-transform flex items-center justify-center opacity-0 transition-[background-color,border-color,opacity] duration-150"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          borderColor: 'var(--nx-cursor-ring)',
          backgroundColor: 'var(--nx-cursor-fill)',
          boxShadow: '2px 2px 0px var(--nx-shadow)',
        }}
      >
        <div
          className="w-1 h-1 rounded-full"
          style={{ backgroundColor: 'var(--nx-highlight)' }}
        />
      </div>

      {/* Micro Context Action Tag */}
      <div
        ref={labelRef}
        className="fixed top-0 left-0 px-1.5 py-0.5 font-mono text-[8px] font-black uppercase tracking-widest pointer-events-none z-[100] border border-black opacity-0 transition-opacity duration-150"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          backgroundColor: 'var(--nx-surface)',
          color: 'var(--nx-highlight)',
        }}
      />
    </>
  );
}
