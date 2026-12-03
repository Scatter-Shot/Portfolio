"use client";
import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Flashlight, ShoppingCart, Smartphone, Monitor, Network } from 'lucide-react';
import { sound } from '@/utils/soundEngine';

// 1. Live Procedural 2D Voxel Terrain & Dynamic Torch Lighting Simulator (NEXUS-01)
function TerrainSim() {
  const canvasRef = useRef(null);
  const [seed, setSeed] = useState(42);
  const [lightingOn, setLightingOn] = useState(true);
  const [roughness, setRoughness] = useState(4);
  const pointerRef = useRef({ x: 160, y: 75 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cols = 34;
    const rows = 16;
    const tile = 10;
    const w = cols * tile;
    const h = rows * tile;
    canvas.width = w;
    canvas.height = h;

    // Deterministic heightmap + cave ore noise
    const pseudoNoise = (x, s) => {
      const n = Math.sin(x * (0.14 + roughness * 0.03) + s * 1.7) * 2.4 +
        Math.cos(x * 0.35 - s * 0.9) * 1.2;
      return Math.round(6 + n);
    };

    const drawFrame = () => {
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, w, h);

      // Subtle stars in sky
      for (let i = 0; i < 14; i++) {
        const sx = ((i * 53 + seed * 17) % (w - 8)) + 4;
        const sy = ((i * 29 + seed * 7) % 45) + 4;
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }

      const lx = pointerRef.current.x;
      const ly = pointerRef.current.y;

      for (let c = 0; c < cols; c++) {
        const surface = Math.max(3, Math.min(rows - 4, pseudoNoise(c, seed)));
        for (let r = surface; r < rows; r++) {
          const hash = Math.abs(Math.sin(c * 12.9898 + r * 78.233 + seed) * 43758.5453) % 1;
          // Carve small caverns
          if (r > surface + 2 && hash < 0.16) continue;

          let color = '#64748B'; // stone
          if (r === surface) color = '#22C55E'; // grass
          else if (r <= surface + 2) color = '#92400E'; // dirt
          else if (r > surface + 3 && hash > 0.88) color = '#38BDF8'; // cyan crystal ore
          else if (r > surface + 4 && hash > 0.8) color = '#FACC15'; // gold ore

          let brightness = 1;
          if (lightingOn) {
            const dx = c * tile + tile / 2 - lx;
            const dy = r * tile + tile / 2 - ly;
            const dist = Math.sqrt(dx * dx + dy * dy);
            brightness = Math.max(0.18, Math.min(1.15, 1.25 - dist / 120));
          }

          ctx.globalAlpha = brightness;
          ctx.fillStyle = color;
          ctx.fillRect(c * tile, r * tile, tile - 0.5, tile - 0.5);
        }
      }
      ctx.globalAlpha = 1;

      if (lightingOn) {
        const grad = ctx.createRadialGradient(lx, ly, 2, lx, ly, 90);
        grad.addColorStop(0, 'rgba(255, 220, 120, 0.45)');
        grad.addColorStop(1, 'rgba(255, 220, 120, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(lx, ly, 90, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawFrame();

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * w,
        y: ((e.clientY - rect.top) / rect.height) * h,
      };
      drawFrame();
    };

    canvas.addEventListener('mousemove', handleMove);
    return () => canvas.removeEventListener('mousemove', handleMove);
  }, [seed, lightingOn, roughness]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
        <span style={{ color: 'var(--nx-highlight)' }}>
          SIMPLEX TERRAIN + 2D TORCH SHADER (MOVE CURSOR OVER WORLD)
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sound.playSelect();
              setSeed((s) => s + 13);
            }}
            className="px-2 py-1 border font-bold flex items-center gap-1"
            style={{
              backgroundColor: 'var(--nx-highlight)',
              color: 'var(--nx-highlight-ink)',
              borderColor: '#000',
            }}
          >
            <RefreshCw size={10} /> SEED #{seed}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playSelect();
              setLightingOn((v) => !v);
            }}
            className="px-2 py-1 border font-bold flex items-center gap-1"
            style={{
              backgroundColor: lightingOn ? 'var(--nx-accent)' : '#1F2937',
              color: lightingOn ? 'var(--nx-accent-contrast)' : '#FFFFFF',
              borderColor: '#000',
            }}
          >
            <Flashlight size={10} /> {lightingOn ? 'TORCH ON' : 'TORCH OFF'}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-44 rounded border-2 cursor-crosshair block"
        style={{ borderColor: 'var(--nx-border-accent)' }}
      />

      <div className="flex items-center gap-3 font-mono text-[10px] text-gray-300">
        <span>NOISE FREQ:</span>
        <input
          type="range"
          min={1}
          max={8}
          value={roughness}
          onChange={(e) => setRoughness(Number(e.target.value))}
          className="flex-1 accent-current"
          style={{ color: 'var(--nx-highlight)' }}
        />
        <span style={{ color: 'var(--nx-highlight)' }}>OCTAVE {roughness}</span>
      </div>
    </div>
  );
}

// 2. Interactive Storefront Micro-Frame & Cart Pipeline Simulator (NEXUS-02)
const STORE_ITEMS = [
  { id: 's1', name: 'GLSL LIGHTING KIT', tag: 'ENGINE', price: '$29' },
  { id: 's2', name: 'KINETIC UI TOKENS', tag: 'REACT', price: '$19' },
  { id: 's3', name: 'VOXEL CHUNK SDK', tag: 'C++20', price: '$49' },
];

function StorefrontSim() {
  const [viewport, setViewport] = useState('desktop');
  const [cart, setCart] = useState(['s1']);

  const toggleItem = (id) => {
    sound.playSelect();
    setCart((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-3 font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <span style={{ color: 'var(--nx-highlight)' }}>
          RESPONSIVE GRID + OPTIMISTIC CART STATE
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sound.playSelect();
              setViewport('desktop');
            }}
            className="px-2 py-1 border flex items-center gap-1 font-bold"
            style={{
              backgroundColor: viewport === 'desktop' ? 'var(--nx-highlight)' : '#000',
              color: viewport === 'desktop' ? 'var(--nx-highlight-ink)' : '#FFF',
              borderColor: 'var(--nx-border-accent)',
            }}
          >
            <Monitor size={10} /> GRID
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playSelect();
              setViewport('mobile');
            }}
            className="px-2 py-1 border flex items-center gap-1 font-bold"
            style={{
              backgroundColor: viewport === 'mobile' ? 'var(--nx-highlight)' : '#000',
              color: viewport === 'mobile' ? 'var(--nx-highlight-ink)' : '#FFF',
              borderColor: 'var(--nx-border-accent)',
            }}
          >
            <Smartphone size={10} /> COMPACT
          </button>
          <span
            className="px-2 py-1 border font-black flex items-center gap-1"
            style={{
              backgroundColor: 'var(--nx-accent)',
              color: 'var(--nx-accent-contrast)',
              borderColor: '#000',
            }}
          >
            <ShoppingCart size={10} /> {cart.length}
          </span>
        </div>
      </div>

      <div
        className={`p-3 border-2 mx-auto transition-all ${
          viewport === 'mobile' ? 'max-w-[260px]' : 'w-full'
        }`}
        style={{
          backgroundColor: 'var(--nx-surface-deep)',
          borderColor: 'var(--nx-border-accent)',
        }}
      >
        <div
          className={`grid gap-2 ${
            viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
          }`}
        >
          {STORE_ITEMS.map((item) => {
            const inCart = cart.includes(item.id);
            return (
              <div
                key={item.id}
                className="p-2 border flex flex-col justify-between gap-2"
                style={{
                  backgroundColor: 'var(--nx-surface-elevated)',
                  borderColor: inCart ? 'var(--nx-highlight)' : 'var(--nx-border-accent)',
                }}
              >
                <div>
                  <span
                    className="text-[8px] px-1 font-black uppercase"
                    style={{
                      backgroundColor: 'var(--nx-accent)',
                      color: 'var(--nx-accent-contrast)',
                    }}
                  >
                    {item.tag}
                  </span>
                  <div className="text-[10px] font-bold text-white mt-1 leading-tight">
                    {item.name}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-1 text-[9px] font-black border transition-colors"
                  style={{
                    backgroundColor: inCart ? 'var(--nx-highlight)' : '#000',
                    color: inCart ? 'var(--nx-highlight-ink)' : 'var(--nx-highlight)',
                    borderColor: 'var(--nx-border-accent)',
                  }}
                >
                  {inCart ? 'IN CART ✓' : `ADD ${item.price}`}
                </button>
              </div>
            );
          })}
        </div>
        <div className="mt-2 pt-2 border-t border-white/10 flex justify-between text-[9px] text-gray-400">
          <span>CLS: 0.00</span>
          <span>HYDRATION: 60 FPS</span>
        </div>
      </div>
    </div>
  );
}

// 3. Interactive Entity Graph Explorer (NEXUS-03)
const NODES = [
  { id: 'archon', label: 'VOID ARCHON', x: 150, y: 36, tier: 'OMEGA', links: ['seal', 'rune'] },
  { id: 'seal', label: 'AETHER SEAL', x: 60, y: 95, tier: 'TIER I', links: ['archon', 'oath'] },
  { id: 'rune', label: 'CHRONO RUNE', x: 240, y: 95, tier: 'TIER I', links: ['archon', 'core'] },
  { id: 'oath', label: 'BLOOD OATH', x: 95, y: 155, tier: 'TIER II', links: ['seal', 'core'] },
  { id: 'core', label: 'SOLARIS CORE', x: 210, y: 155, tier: 'RELIC', links: ['rune', 'oath'] },
];

function CodexGraphSim() {
  const [selectedId, setSelectedId] = useState('archon');
  const active = NODES.find((n) => n.id === selectedId) || NODES[0];

  const edges = [
    ['archon', 'seal'],
    ['archon', 'rune'],
    ['seal', 'oath'],
    ['rune', 'core'],
    ['oath', 'core'],
  ];

  return (
    <div className="space-y-2.5 font-mono">
      <div className="flex items-center justify-between text-[10px]">
        <span style={{ color: 'var(--nx-highlight)' }} className="flex items-center gap-1.5">
          <Network size={12} /> CLICK ENTITY NODE TO TRAVERSE GRAPH
        </span>
        <span className="text-emerald-400 font-bold">QUERY: 0.38ms</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
        <div
          className="sm:col-span-7 border-2 p-2"
          style={{
            backgroundColor: 'var(--nx-surface-deep)',
            borderColor: 'var(--nx-border-accent)',
          }}
        >
          <svg viewBox="0 0 300 185" className="w-full h-36">
            {edges.map(([a, b]) => {
              const nA = NODES.find((n) => n.id === a);
              const nB = NODES.find((n) => n.id === b);
              const highlighted = a === selectedId || b === selectedId;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={nA.x}
                  y1={nA.y}
                  x2={nB.x}
                  y2={nB.y}
                  stroke={highlighted ? 'var(--nx-highlight)' : 'rgba(255,255,255,0.2)'}
                  strokeWidth={highlighted ? 2.5 : 1.2}
                />
              );
            })}
            {NODES.map((n) => {
              const isSelected = n.id === selectedId;
              const isLinked = active.links.includes(n.id);
              return (
                <g
                  key={n.id}
                  onClick={() => {
                    sound.playSelect();
                    setSelectedId(n.id);
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={isSelected ? 14 : 10}
                    fill={
                      isSelected
                        ? 'var(--nx-highlight)'
                        : isLinked
                          ? 'var(--nx-accent)'
                          : '#18181B'
                    }
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={n.x}
                    y={n.y + 23}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="bold"
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div
          className="sm:col-span-5 p-2.5 border text-[10px] space-y-1.5"
          style={{
            backgroundColor: 'var(--nx-surface-elevated)',
            borderColor: 'var(--nx-border-accent)',
          }}
        >
          <div className="text-[8px] uppercase text-gray-400">JSON SCHEMA RECORD</div>
          <div className="font-bold" style={{ color: 'var(--nx-highlight)' }}>
            {active.label}
          </div>
          <div className="text-[9px] text-gray-300">HIERARCHY: {active.tier}</div>
          <div className="text-[9px] text-gray-300">
            EDGES: [{active.links.join(', ')}]
          </div>
          <div className="text-[8px] text-emerald-400 pt-1 border-t border-white/10">
            RELATIONAL INTEGRITY: VERIFIED
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArsenalSimulation({ simType }) {
  if (simType === 'terrain') return <TerrainSim />;
  if (simType === 'storefront') return <StorefrontSim />;
  return <CodexGraphSim />;
}
