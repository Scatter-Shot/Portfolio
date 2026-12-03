export const NAV_ITEMS = [
  {
    id: 'STATUS',
    keyNum: '1',
    shortLabel: 'DOSSIER',
    label: '01. OPERATIVE DOSSIER',
    desc: 'Engineer ID, Disciplines & Dual-Mode Radar',
    tvFeed: {
      code: 'FEED 01',
      title: 'OPERATIVE // VARUN',
      subtitle: 'CSE 2ND YEAR · ABES ENG. COLLEGE',
      tag: 'LV. 99 SYSTEMS & FRONTEND',
    },
  },
  {
    id: 'ARSENAL',
    keyNum: '2',
    shortLabel: 'ARSENAL',
    label: '02. ARSENAL (PROJECTS)',
    desc: 'Interactive Engine & Platform Simulations',
    tvFeed: {
      code: 'FEED 02',
      title: 'ARSENAL // FORGE',
      subtitle: 'C++ SANDBOX · STOREFRONTS · CODEX',
      tag: 'LIVE INTERACTIVE PREVIEWS READY',
    },
  },
  {
    id: 'SOCIAL_LINKS',
    keyNum: '3',
    shortLabel: 'PILLARS',
    label: '03. SYSTEM PILLARS',
    desc: 'Architectural Disciplines & Milestones',
    tvFeed: {
      code: 'FEED 03',
      title: 'PILLARS // MASTERY',
      subtitle: 'LOW-LEVEL C++ · REACT 19 · MOTION',
      tag: '4 CORE TIER-1 ARCHITECTURES',
    },
  },
  {
    id: 'HOBBIES',
    keyNum: '4',
    shortLabel: 'QUESTS',
    label: '04. SIDE QUESTS (HOBBIES)',
    desc: 'Games, Sports, Novels & Tactile Design',
    tvFeed: {
      code: 'FEED 04',
      title: 'SIDE QUESTS // LORE',
      subtitle: 'ENGINES · ATHLETICS · NOVELCRAFT',
      tag: 'CREATIVITY & REFLEX PIPELINES',
    },
  },
  {
    id: 'SYSTEM',
    keyNum: '5',
    shortLabel: 'COMMS',
    label: '05. COMMS TERMINAL',
    desc: 'Oscilloscope Uplink & Signal Dispatch',
    tvFeed: {
      code: 'FEED 05',
      title: 'COMMS // UPLINK',
      subtitle: 'CARRIER 104.5 GHz · ENCRYPTED',
      tag: 'DIRECT COLLABORATION TERMINAL',
    },
  },
];

export const WEATHERS = [
  { id: 'SUNNY', label: 'OPTIMAL', desc: 'OPTIMAL SYSTEM COND.' },
  { id: 'RAINY', label: 'RAIN', desc: 'PRECIPITATION ACTIVE' },
  { id: 'FOGGY', label: 'FOG', desc: 'ATMOSPHERIC HAZE' },
  { id: 'CLOUDY', label: 'OVERCAST', desc: 'OVERCAST SKY' },
];

export const DISCIPLINES = [
  { name: 'LOW-LEVEL C++', focus: 'CORE SYSTEMS', level: 95, desc: 'Simulations, Memory Safety, RAII & SIMD' },
  { name: 'MODERN FRONTEND', focus: 'NEXT.JS / REACT', level: 94, desc: 'SSR, Micro-interactions, Zustand & State' },
  { name: 'GRAPHICS & SHADERS', focus: 'OPENGL / GLSL', level: 91, desc: 'Dynamic Shaders, Procedural Noise & Lighting' },
  { name: 'MOTION CHOREOGRAPHY', focus: 'TACTILE UX', level: 96, desc: 'Framer Motion, GSAP & Web Audio API' },
  { name: 'ALGORITHMS & MATH', focus: 'COMPUTATIONAL', level: 90, desc: 'Spatial Hashing, Pathfinding & Data Structs' },
  { name: 'SOFTWARE ARCHITECTURE', focus: 'ENGINEERING', level: 92, desc: 'Modular Component Trees & CI/CD Pipelines' },
];

export const COMBAT_STATS = [
  { label: 'ST [STRENGTH]', val: 95, desc: 'C++ Systems Architecture & Low-Level Memory' },
  { label: 'MA [MAGIC]', val: 94, desc: 'Modern Frontend React/Next.js & Dynamic Frameworks' },
  { label: 'EN [ENDURANCE]', val: 92, desc: 'Reliable Test Coverage & Production Stability' },
  { label: 'AG [AGILITY]', val: 96, desc: 'Kinetic UI Animations, GSAP & Rapid Prototyping' },
  { label: 'LU [LUCK]', val: 88, desc: 'Algorithmic Optimization & Problem Solving' },
];

export const RADAR_MODES = {
  persona: {
    id: 'persona',
    title: 'SOCIAL ATTRIBUTES // PENTAGON',
    badge: 'MAX LV. 5',
    stats: [
      { name: 'COURAGE', rank: 'RANK 5 [HEROIC]', desc: 'Fearless C++ low-level debugging & zero-pointer fearlessness', value: 96, angle: -90 },
      { name: 'DILIGENCE', rank: 'RANK 5 [TRANSCENDENT]', desc: 'Rock-solid coding discipline, tests, and architectural consistency', value: 92, angle: -18 },
      { name: 'UNDERSTANDING', rank: 'RANK 5 [SAINTLY]', desc: 'Empathetic product design & intuitive user-first UX intuition', value: 90, angle: 54 },
      { name: 'EXPRESSION', rank: 'RANK 5 [ENTHRALLING]', desc: 'Cinematic motion graphics, tactile micro-interactions & visual flow', value: 95, angle: 126 },
      { name: 'KNOWLEDGE', rank: 'RANK 5 [SAGE-LIKE]', desc: 'Data structures, algorithm complexity & systems design theory', value: 94, angle: 198 },
    ],
  },
  engineering: {
    id: 'engineering',
    title: 'ENGINEERING MATRIX // PENTAGON',
    badge: 'SYSTEMS LV. 99',
    stats: [
      { name: 'C++ / CORE', rank: 'TIER 1 [95%]', desc: 'Memory pools, spatial hashing, RAII & high-throughput simulation loops', value: 95, angle: -90 },
      { name: 'REACT / NEXT', rank: 'TIER 1 [94%]', desc: 'React 19, App Router SSR, design systems & resilient client state', value: 94, angle: -18 },
      { name: 'GLSL / GFX', rank: 'TIER 1 [91%]', desc: 'OpenGL fragment shaders, procedural noise & 2D dynamic lighting', value: 91, angle: 54 },
      { name: 'MOTION / DSP', rank: 'TIER 1 [96%]', desc: 'Framer Motion spring physics, GSAP timelines & Web Audio synthesis', value: 96, angle: 126 },
      { name: 'DSA / MATH', rank: 'TIER 1 [90%]', desc: 'Graph traversals, pathfinding, chunk streaming & algorithmic profiling', value: 90, angle: 198 },
    ],
  },
};

export const ARSENAL_PROJECTS = [
  {
    slot: 'ENGINE MODULE',
    filterKey: 'SYSTEMS',
    id: 'NEXUS-01',
    name: '2D Procedural Sandbox RPG',
    category: 'SYSTEMS & SIMULATION // C++',
    summary:
      'High-performance tile-based sandbox engine inspired by Terraria, featuring procedural simplex noise terrain, spatial hashing collision detection, dynamic lighting shaders, and custom physics simulation.',
    stats: { PERFORMANCE: '60 FPS', STABILITY: '99%', EFFICIENCY: 'LOW RAM' },
    effect: 'Specialization: Infinite chunk-streamed voxel worlds with locked 60FPS physics.',
    tech: ['C++', 'OpenGL', 'GLSL Shaders', 'Data Structures', 'Simplex Noise'],
    highlights: [
      'Fixed-timestep 60Hz physics loop decoupled from interpolated GLSL rendering',
      '16x16 chunk streaming cache with O(1) spatial hash entity lookup',
      '2D flood-fill & raymarched dynamic torch illumination pass',
    ],
    simType: 'terrain',
  },
  {
    slot: 'FRONTEND SUITE',
    filterKey: 'FRONTEND',
    id: 'NEXUS-02',
    name: 'Tactical Storefront Web Replicas',
    category: 'REACTIVE ARCHITECTURE // REACT',
    summary:
      'Pixel-perfect, high-fidelity clones of major gaming platforms including Steam and Epic Games, focusing on responsive layout engines, dynamic cart pipelines, and physics-driven micro-interactions.',
    stats: { LIGHTHOUSE: '100', RESPONSIVE: '100%', INTERACTION: 'TACTILE' },
    effect: 'Specialization: Zero layout thrashing, state desync resistance, and edge caching.',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
    highlights: [
      'Sub-16ms GPU-composited card hover & carousel spring choreography',
      'Optimistic cart state pipeline with conflict-free item synchronization',
      'Responsive grid architecture adapting seamlessly from 360px to 4K',
    ],
    simType: 'storefront',
  },
  {
    slot: 'DATABASE MATRIX',
    filterKey: 'DATA',
    id: 'NEXUS-03',
    name: 'Dark Fantasy Codex Database',
    category: 'KNOWLEDGE BASE & ENTITY GRAPH',
    summary:
      'Interactive digital encyclopedia and entity hierarchy matrix engineered for cosmic horror fiction and multifaceted magic rule systems with graph relation mapping.',
    stats: { RELATIONS: 'COMPLEX', QUERY: 'SUB-MS', SCHEMA: 'TYPED' },
    effect: 'Specialization: Accelerates complex schema querying and entity relational graphs.',
    tech: ['Next.js', 'TypeScript', 'GSAP', 'JSON Schema', 'Tailwind CSS'],
    highlights: [
      'Typed JSON-schema lore entities with bidirectional cross-reference indexing',
      'Interactive hierarchy & power-system graph traversal with instant filtering',
      'Timeline-driven GSAP codex page reveals & tactile archival cards',
    ],
    simType: 'codex',
  },
];

export const SYSTEM_PILLARS = [
  {
    code: 'PILLAR 01',
    title: 'FULL-STACK SYSTEMS',
    discipline: 'DISTRIBUTED ARCHITECTURE & APIS',
    status: 'TIER 1 [MASTERED]',
    mastery: 94,
    quote: '"Engineering robust software pipelines where low-latency backends connect seamlessly to reactive frontends."',
    pattern: 'CHUNK STREAMING & EDGE STATE SYNC',
    milestones: [
      'Engineered procedural tile generation algorithms with spatial hashing.',
      'Constructed scalable state machines and chunk-streaming pipelines.',
      'Core Mastery: End-to-End Type Safety, Server Actions & Edge Caching.',
    ],
  },
  {
    code: 'PILLAR 02',
    title: 'LOW-LEVEL C++',
    discipline: 'SYSTEMS, MEMORY & GLSL SHADERS',
    status: 'TIER 1 [MASTERED]',
    mastery: 95,
    quote: '"Speed and precision. Low-level memory managed with relentless pointer accuracy and cache locality."',
    pattern: 'RAII OWNERSHIP & CACHE-ALIGNED ARRAYS',
    milestones: [
      'Crafted custom GLSL lighting shaders and dynamic vertex buffers.',
      'Engineered sub-millisecond physics simulations and collision detection.',
      'Core Mastery: Zero-leak, cache-friendly data structures & RAII.',
    ],
  },
  {
    code: 'PILLAR 03',
    title: 'FRONTEND ARCHITECTURE',
    discipline: 'REACT 19, NEXT.JS & TAILWIND',
    status: 'TIER 1 [MASTERED]',
    mastery: 95,
    quote: '"Unshakable foundations. Building web applications and dashboards that never suffer layout thrashing."',
    pattern: 'COMPOSITIONAL TOKENS & GPU LAYERS',
    milestones: [
      'Engineered high-fidelity responsive clones of Steam and Epic storefronts.',
      'Achieved 100/100 Lighthouse performance through SSR and asset optimization.',
      'Core Mastery: Flawless design-system component architectures.',
    ],
  },
  {
    code: 'PILLAR 04',
    title: 'MOTION & INTERACTION',
    discipline: 'FRAMER MOTION, GSAP & AUDIO DSP',
    status: 'TIER 1 [MASTERED]',
    mastery: 96,
    quote: '"Bringing digital interfaces to life with kinetic physics, tactile feedback, and synchronized soundscapes."',
    pattern: 'SPRING PHYSICS & WEB AUDIO SYNTHESIS',
    milestones: [
      'Choreographed fluid multi-stage route transitions and spring physics.',
      'Synthesized responsive Web Audio soundscapes for interactive user feedback.',
      'Core Mastery: Tactile, visceral user delight on every interaction.',
    ],
  },
];

export const HOBBIES = [
  {
    id: 'GAMING',
    title: 'GAMING & ENGINE DECONSTRUCTION',
    category: 'VIRTUAL WORLDS & ARCHITECTURE',
    badge: 'ENGINE SPECIALIST',
    summary:
      'Passionate video gamer with a maker mindset. Beyond just playing games, I love exploring how they function under the hood—dissecting game engine loops, procedural noise algorithms, collision math, and shader pipelines.',
    tags: ['Game Engines', 'Procedural Generation', 'GLSL Shaders', 'Voxel Sandboxes', 'RPGs', 'Collision Math'],
    metric: 'ENGINEERING MINDSET // HIGH',
    interactiveType: 'gameloop',
  },
  {
    id: 'SPORTS',
    title: 'ATHLETICS & COMPETITIVE SPORTS',
    category: 'PHYSICAL STAMINA & TEAMPLAY',
    badge: 'MULTI-SPORT ATHLETE',
    summary:
      'Active competitor across both court and field. Regularly play Basketball, Volleyball, Football, Cricket, Badminton, and Table Tennis. The fast reflexes, endurance, and team synergy translate directly into engineering persistence.',
    tags: ['Basketball', 'Volleyball', 'Football', 'Cricket', 'Badminton', 'Table Tennis'],
    metric: 'STAMINA // LEVEL 99',
    interactiveType: 'sports',
  },
  {
    id: 'WRITING',
    title: 'NOVELS & CREATIVE WRITING',
    category: 'LITERATURE & WORLDBUILDING',
    badge: 'AUTHOR & WORLDBUILDER',
    summary:
      'Voracious reader of rich fiction and expansive worldbuilding, and an active novelist. Crafting original stories, character psychologies, tension arcs, and multifaceted magic/cosmic lore systems that fuel creative imagination.',
    tags: ['Novel Writing', 'Fiction Reading', 'Worldbuilding Lore', 'Narrative Arcs', 'Story Architecture'],
    metric: 'NARRATIVE DESIGN // ACTIVE',
    interactiveType: 'lore',
  },
  {
    id: 'CRAFTS',
    title: 'ART, CRAFT & TACTILE DESIGN',
    category: 'VISUAL CREATIVITY & PROTOTYPING',
    badge: 'MAKER & DESIGNER',
    summary:
      'Hands-on background in art, crafting, and physical design. Exploring shapes, colors, and textures by hand informs how I approach digital interface design—blending kinetic responsiveness with tactile, playful delight.',
    tags: ['Visual Art', 'Physical Crafts', 'Tactile Aesthetics', 'Color Theory', 'Creative Prototyping'],
    metric: 'CREATIVITY // UNCONSTRAINED',
    interactiveType: 'tactile',
  },
];
