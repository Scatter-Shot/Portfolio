"use client";
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNexus } from '@/context/NexusContext';

export default function P4TVStatic({ isVisible }) {
  const { theme, themeId } = useNexus();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center overflow-hidden bg-black/30 select-none will-change-transform"
        >
          {/* Theme-Specific Kinetic Wipe Slice */}
          {themeId === 'darkhour' ? (
            <motion.div
              initial={{ x: '100%', skewX: -15 }}
              animate={{ x: '-10%', skewX: -15 }}
              exit={{ x: '-120%', skewX: -15 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 w-[130vw] bg-gradient-to-r from-[#0033AA]/40 via-[#00E5FF]/35 to-transparent"
            />
          ) : (
            <div className="w-full h-8 sm:h-10 rainbow-strip shadow-[0_0_20px_rgba(255,255,255,0.6)] border-y-2 border-black transform -skew-y-2 will-change-transform opacity-90" />
          )}

          {/* High Voltage Beam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.16, ease: 'easeInOut' }}
            className="w-full h-1 bg-white z-20 my-1 will-change-transform"
            style={{ boxShadow: '0 0 25px var(--nx-highlight)' }}
          />

          {/* Snappy Channel Label */}
          <div
            className="relative z-30 font-display font-p4-display text-lg sm:text-xl px-4 py-0.5 border-3 border-black shadow-md p4-skew will-change-transform"
            style={{
              backgroundColor: 'var(--nx-surface)',
              color: 'var(--nx-highlight)',
            }}
          >
            <span className="p4-skew-reverse block tracking-widest font-black">
              {theme.transitionLabel}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
