import type { ReactNode } from 'react';

/* Shaded biology illustrations for the Biology Tutor Al Ain page, drawn in the Ustaad navy and
   gold palette. Everything is inline SVG so it stays sharp at any size. No arrows anywhere. */

const GOLD = '#f0c96a';
const GOLD_D = '#b8892a';
const BLUE = '#93c5fd';
const BLUE_L = '#bfdbfe';

/* ── DNA double helix with depth: back strands fainter and thinner, base pairs as two-colour rungs ── */
export function Helix({ id, h, amp, turns, rungs, width = 4, node = 3 }: {
  id: string; h: number; amp: number; turns: number; rungs: number; width?: number; node?: number;
}) {
  const parts: { z: number; el: ReactNode }[] = [];
  const N = 140;
  const ang = (y: number) => 2 * Math.PI * turns * (y / h);
  [0, Math.PI].forEach((phase, s) => {
    for (let i = 0; i < N; i++) {
      const y0 = (i * h) / N, y1 = ((i + 1) * h) / N;
      const a0 = ang(y0) + phase, a1 = ang(y1) + phase;
      const z = (Math.cos(a0) + Math.cos(a1)) / 2;
      const d = (z + 1) / 2;
      parts.push({
        z,
        el: <line key={`s${s}-${i}`} x1={amp * Math.sin(a0)} y1={y0} x2={amp * Math.sin(a1)} y2={y1}
          stroke={s ? `url(#${id}-b)` : `url(#${id}-g)`} strokeWidth={width * (0.55 + 0.45 * d)} strokeOpacity={0.3 + 0.7 * d} strokeLinecap="round" />,
      });
    }
  });
  for (let r = 0; r < rungs; r++) {
    const y = ((r + 0.5) * h) / rungs;
    const a = ang(y);
    const xa = amp * Math.sin(a), xb = -xa;
    const za = Math.cos(a), zb = -za;
    parts.push({
      z: -0.05,
      el: <g key={`r${r}`} strokeLinecap="round" strokeWidth={width * 0.55} strokeOpacity="0.7">
        <line x1={xa} y1={y} x2={0} y2={y} stroke={r % 2 ? BLUE : GOLD} />
        <line x1={0} y1={y} x2={xb} y2={y} stroke={r % 2 ? GOLD : BLUE} />
      </g>,
    });
    [[xa, za, 'g'], [xb, zb, 'b']].forEach(([x, z, c], k) => {
      const d = ((z as number) + 1) / 2;
      parts.push({
        z: (z as number) + 0.01,
        el: <circle key={`n${r}-${k}`} cx={x as number} cy={y} r={node * (0.6 + 0.4 * d)} fill={`url(#${id}-n${c})`} fillOpacity={0.35 + 0.65 * d} />,
      });
    });
  }
  parts.sort((p, q) => p.z - q.z);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={h}><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor={GOLD_D} /></linearGradient>
        <linearGradient id={`${id}-b`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={h}><stop offset="0" stopColor={BLUE_L} /><stop offset="1" stopColor="#3b82f6" /></linearGradient>
        <radialGradient id={`${id}-ng`} cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor="#fff7d6" /><stop offset="0.5" stopColor={GOLD} /><stop offset="1" stopColor={GOLD_D} /></radialGradient>
        <radialGradient id={`${id}-nb`} cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor="#eff6ff" /><stop offset="0.5" stopColor={BLUE} /><stop offset="1" stopColor="#2563eb" /></radialGradient>
      </defs>
      {parts.map(p => p.el)}
    </g>
  );
}

/* ── Plant cell: wall, membrane, vacuole, nucleus with nucleolus, chloroplasts with grana,
      mitochondria with cristae, rough ER and ribosomes. Drawn in a 200 x 150 box centred on 0,0. ── */
export function PlantCell({ id }: { id: string }) {
  const chloro: [number, number, number][] = [[-68, 34, -24], [66, -46, 14], [74, 30, -32], [-18, 54, 6], [26, -55, -6], [-76, -2, 80]];
  const ribo: [number, number][] = [[-30, -50], [-20, -56], [50, 52], [58, 46], [-48, 50], [80, -10], [84, 4], [-84, 40], [10, 58], [-6, -58]];
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-cy`} cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#3471c9" stopOpacity="0.55" /><stop offset="1" stopColor="#0b2552" stopOpacity="0.55" /></radialGradient>
        <linearGradient id={`${id}-w`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="0.5" stopColor={GOLD} /><stop offset="1" stopColor={GOLD_D} /></linearGradient>
        <radialGradient id={`${id}-nu`} cx="0.38" cy="0.35" r="0.75"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.55" stopColor={GOLD} /><stop offset="1" stopColor="#9a7420" /></radialGradient>
        <linearGradient id={`${id}-va`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={BLUE_L} stopOpacity="0.4" /><stop offset="1" stopColor={BLUE} stopOpacity="0.12" /></linearGradient>
        <linearGradient id={`${id}-ch`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a7f3d0" /><stop offset="1" stopColor="#15803d" /></linearGradient>
        <linearGradient id={`${id}-mi`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor="#c2771f" /></linearGradient>
      </defs>
      <rect x="-100" y="-75" width="200" height="150" rx="32" fill="none" stroke={`url(#${id}-w)`} strokeWidth="6" />
      <rect x="-93" y="-68" width="186" height="136" rx="26" fill={`url(#${id}-cy)`} stroke={BLUE} strokeOpacity="0.75" strokeWidth="1.6" />
      <path d="M-22 -32 C8 -50 62 -42 64 -8 C66 24 40 42 6 40 C-24 38 -42 16 -40 -6 C-38 -20 -32 -27 -22 -32 Z" fill={`url(#${id}-va)`} stroke={BLUE_L} strokeOpacity="0.7" strokeWidth="1.4" />
      <path d="M-4 -24 C14 -32 40 -26 44 -8" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
      {/* rough ER around the nucleus */}
      <g fill="none" stroke={BLUE_L} strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round">
        <path d="M-84 -40 q4 -6 8 0 t8 0 t8 0" />
        <path d="M-36 -40 q4 -6 8 0 t8 0" />
        <path d="M-86 -16 q4 6 8 0 t8 0" />
      </g>
      <circle cx="-58" cy="-30" r="25" fill="none" stroke="#fde68a" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="2 4" />
      <circle cx="-58" cy="-30" r="21" fill={`url(#${id}-nu)`} stroke="#fde68a" strokeWidth="1.6" />
      <circle cx="-53" cy="-26" r="7" fill="#8a6418" fillOpacity="0.85" />
      <circle cx="-64" cy="-37" r="4" fill="#fff" fillOpacity="0.35" />
      {chloro.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx="15" ry="8" fill={`url(#${id}-ch)`} stroke="#d1fae5" strokeOpacity="0.7" strokeWidth="1" />
          {[-7, 0, 7].map(dx => <rect key={dx} x={dx - 2.2} y="-3.5" width="4.4" height="7" rx="1.2" fill="#14532d" fillOpacity="0.55" />)}
        </g>
      ))}
      {[[38, 50, 18], [-78, 52, -10]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x="-12" y="-6" width="24" height="12" rx="6" fill={`url(#${id}-mi)`} stroke="#fef3c7" strokeOpacity="0.7" strokeWidth="0.9" />
          <path d="M-8 -3 v5 M-4 3 v-5 M0 -3 v5 M4 3 v-5 M8 -3 v5" stroke="#7a4f0e" strokeOpacity="0.6" strokeWidth="1" />
        </g>
      ))}
      {ribo.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill={BLUE_L} fillOpacity="0.8" />)}
      <path d="M-82 -56 C-60 -70 -20 -72 10 -70" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/* ── Leaf with a curved midrib, branching veins and a soft gradient. Box about 120 x 170, centred. ── */
export function LeafArt({ id }: { id: string }) {
  const veins = [-48, -26, -4, 18, 40];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-f`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#86efac" stopOpacity="0.55" /><stop offset="1" stopColor="#166534" stopOpacity="0.35" /></linearGradient>
        <linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor={GOLD_D} /></linearGradient>
      </defs>
      <path d="M0 -84 C40 -60 56 -10 44 30 C34 62 14 76 0 84 C-14 76 -34 62 -44 30 C-56 -10 -40 -60 0 -84 Z" fill={`url(#${id}-f)`} stroke="#bbf7d0" strokeOpacity="0.75" strokeWidth="1.8" />
      <path d="M0 -78 C4 -30 4 30 0 96" fill="none" stroke={`url(#${id}-v)`} strokeWidth="2.6" strokeLinecap="round" />
      <g fill="none" stroke={`url(#${id}-v)`} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85">
        {veins.map(y => (
          <g key={y}>
            <path d={`M2 ${y} C14 ${y - 6} 26 ${y - 14} 34 ${y - 26}`} />
            <path d={`M1 ${y} C-12 ${y - 6} -24 ${y - 14} -32 ${y - 26}`} />
          </g>
        ))}
      </g>
      <path d="M-30 -40 C-24 -58 -14 -68 -4 -74" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/* ── Red blood cell, seen from an angle ── */
function RedCell({ x, y, r, rot, o }: { x: number; y: number; r: number; rot: number; o: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <ellipse rx={r} ry={r * 0.62} fill="url(#hero-rbc)" />
      <ellipse rx={r * 0.5} ry={r * 0.28} cx={r * 0.05} cy={r * 0.04} fill="#7f1d1d" fillOpacity="0.45" />
      <ellipse rx={r * 0.7} ry={r * 0.3} cx={-r * 0.1} cy={-r * 0.22} fill="#fff" fillOpacity="0.12" />
    </g>
  );
}

/* ── Hero backdrop ── */
export function HeroLife() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="bal-dots" width="34" height="34" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="rgba(120,170,255,0.10)" />
          </pattern>
          <radialGradient id="bal-glow" cx="0.5" cy="0.45" r="0.55">
            <stop offset="0" stopColor="#1e4fa0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#060f22" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hero-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#3b82f6" stopOpacity="0.22" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hero-rbc" cx="0.4" cy="0.35" r="0.7">
            <stop offset="0" stopColor="#fca5a5" />
            <stop offset="0.6" stopColor="#dc2626" />
            <stop offset="1" stopColor="#7f1d1d" />
          </radialGradient>
        </defs>
        <rect width="1200" height="560" fill="url(#bal-dots)" />
        <rect width="1200" height="560" fill="url(#bal-glow)" />

        <g className="hidden sm:inline">
          {/* DNA, left */}
          <ellipse cx="135" cy="290" rx="120" ry="260" fill="url(#hero-halo)" />
          <g transform="translate(135 40)" opacity="0.85">
            <Helix id="hero-dna" h={480} amp={50} turns={2.3} rungs={24} width={5.5} node={4.2} />
          </g>

          {/* plant cell, top right */}
          <ellipse cx="1075" cy="200" rx="150" ry="120" fill="url(#hero-halo)" />
          <g transform="translate(1075 200) rotate(-6) scale(0.8)" opacity="0.9">
            <PlantCell id="hero-cell" />
          </g>

          {/* red blood cells, right middle */}
          <RedCell x={1000} y={318} r={17} rot={-20} o={0.55} />
          <RedCell x={1050} y={300} r={12} rot={30} o={0.4} />
          <RedCell x={1150} y={330} r={14} rot={-50} o={0.45} />

          {/* leaf, bottom right */}
          <g transform="translate(1110 440) rotate(-32) scale(0.78)" opacity="0.75">
            <LeafArt id="hero-leaf" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ── Body map for "Explain why a person breathes faster while running" ── */
export const BODY_POINTS = [
  { x: 118, y: 214 }, // 1 thigh muscle (cells)
  { x: 50, y: 128 },  // 2 artery in the arm (blood)
  { x: 100, y: 24 },  // 3 brain
  { x: 100, y: 140 }, // 4 diaphragm
  { x: 122, y: 92 },  // 5 alveoli in the lung
  { x: 90, y: 110 },  // 6 heart
];

/* Left half of the outline, from the neck down to the crotch, as cubic segments; the right half is
   its mirror image. */
const HALF: [number, number, number, number, number, number][] = [
  [92, 56, 88, 59, 80, 61],
  [68, 64, 58, 68, 55, 80],
  [52, 94, 50, 110, 48, 126],
  [46, 142, 43, 156, 41, 168],
  [40, 174, 40, 182, 45, 183],
  [50, 184, 52, 178, 53, 170],
  [55, 156, 58, 138, 61, 120],
  [62, 112, 63, 104, 65, 98],
  [67, 116, 67, 134, 65, 150],
  [63, 166, 64, 196, 68, 226],
  [71, 248, 73, 264, 74, 274],
  [75, 282, 86, 286, 92, 282],
  [95, 272, 95, 244, 96, 216],
  [97, 196, 98, 180, 100, 172],
];
const BODY_PATH = (() => {
  const start: [number, number] = [92, 48];
  let d = `M${start[0]} ${start[1]}`;
  HALF.forEach(s => { d += ` C${s[0]} ${s[1]} ${s[2]} ${s[3]} ${s[4]} ${s[5]}`; });
  const m = (x: number) => 200 - x;
  for (let i = HALF.length - 1; i >= 0; i--) {
    const s = HALF[i];
    const prev = i ? [HALF[i - 1][4], HALF[i - 1][5]] : start;
    d += ` C${m(s[2])} ${s[3]} ${m(s[0])} ${s[1]} ${m(prev[0])} ${prev[1]}`;
  }
  return `${d} Z`;
})();
const LUNG_L = 'M94 74 C86 70 75 75 71 88 C67 102 67 118 71 129 C77 134 89 132 95 125 C97 108 97 90 94 74 Z';
const LUNG_R = 'M106 74 C114 70 125 75 129 88 C133 102 133 118 129 129 C123 134 111 132 105 125 C103 108 103 90 106 74 Z';

export function BodyMap({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const on = (i: number) => active === i;
  const fill = (i: number, grad: string) => (on(i) ? 'url(#bm-gold)' : `url(#${grad})`);
  return (
    <svg viewBox="0 0 200 290" className="w-full h-full" role="img" aria-label="Body diagram: the six steps of the answer on the muscles, blood, brain, diaphragm, lungs and heart">
      <defs>
        <radialGradient id="bm-glow"><stop offset="0%" stopColor={GOLD} stopOpacity="0.6" /><stop offset="100%" stopColor={GOLD} stopOpacity="0" /></radialGradient>
        <linearGradient id="bm-body" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor={BLUE} stopOpacity="0.22" /><stop offset="100%" stopColor={BLUE} stopOpacity="0.05" /></linearGradient>
        <linearGradient id="bm-gold" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor={GOLD_D} /></linearGradient>
        <linearGradient id="bm-brain" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fbcfe8" /><stop offset="1" stopColor="#db2777" /></linearGradient>
        <linearGradient id="bm-lung" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={BLUE_L} stopOpacity="0.95" /><stop offset="1" stopColor="#2563eb" stopOpacity="0.75" /></linearGradient>
        <radialGradient id="bm-heart" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#fecaca" /><stop offset="0.5" stopColor="#ef4444" /><stop offset="1" stopColor="#991b1b" /></radialGradient>
        <linearGradient id="bm-muscle" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fdba74" /><stop offset="1" stopColor="#c2410c" /></linearGradient>
      </defs>
      {/* outline */}
      <ellipse cx="100" cy="27" rx="17" ry="21" fill="url(#bm-body)" stroke={BLUE} strokeOpacity="0.6" strokeWidth="1.4" />
      <path d={BODY_PATH} fill="url(#bm-body)" stroke={BLUE} strokeOpacity="0.6" strokeWidth="1.4" strokeLinejoin="round" />
      {/* brain */}
      <path d="M86 26 C84 14 95 8 102 10 C112 8 118 16 116 26 C118 34 110 38 100 37 C90 38 84 34 86 26 Z" fill={fill(2, 'bm-brain')} fillOpacity="0.9" />
      <path d="M92 18 q4 4 0 8 M100 13 q-3 6 2 10 q4 4 0 9 M108 17 q-4 5 1 9 M90 31 q6 -2 10 2" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
      {/* airway and lungs */}
      <path d="M100 52 V78 M100 78 Q93 81 88 90 M100 78 Q107 81 112 90" fill="none" stroke={BLUE_L} strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" />
      <path d={LUNG_L} fill={fill(4, 'bm-lung')} fillOpacity="0.85" stroke={BLUE_L} strokeOpacity="0.6" />
      <path d={LUNG_R} fill={fill(4, 'bm-lung')} fillOpacity="0.85" stroke={BLUE_L} strokeOpacity="0.6" />
      <g fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round">
        <path d="M88 90 Q84 100 80 104 M88 90 Q86 104 86 116 M84 98 L76 96" />
        <path d="M112 90 Q116 100 120 104 M112 90 Q114 104 114 116 M116 98 L124 96" />
      </g>
      {/* heart */}
      <path d="M90 102 C86 96 78 98 78 106 C78 114 86 120 92 124 C98 118 104 112 102 105 C101 98 94 97 90 102 Z" fill={fill(5, 'bm-heart')} className={on(5) ? 'animate-pulse' : ''} />
      <path d="M92 101 C92 93 99 91 103 95" fill="none" stroke={on(5) ? GOLD : '#f87171'} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="84" cy="105" rx="3" ry="2" fill="#fff" fillOpacity="0.35" />
      {/* diaphragm */}
      <path d="M67 136 Q100 120 133 136" fill="none" stroke={on(3) ? GOLD : BLUE_L} strokeWidth="3.2" strokeLinecap="round" />
      {/* artery in the arm */}
      <path d="M66 70 C60 84 56 104 54 124 C52 144 48 160 45 176" fill="none" stroke={on(1) ? GOLD : '#ef4444'} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M55 112 L59 118 M52 146 L56 152" fill="none" stroke={on(1) ? GOLD : '#ef4444'} strokeWidth="1.4" strokeLinecap="round" />
      {/* thigh muscle */}
      <path d="M117 180 C127 196 127 236 119 258 C110 236 108 196 117 180 Z" fill={fill(0, 'bm-muscle')} fillOpacity="0.9" />
      <path d="M114 196 C113 214 113 232 116 248 M118 190 C118 212 118 234 119 252 M121 196 C123 214 123 232 121 248" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.9" />
      {/* the chain, in order */}
      <polyline points={BODY_POINTS.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="3 4" />
      {BODY_POINTS.map((p, i) => (
        <g key={i} onClick={() => onPick(i)} className="cursor-pointer">
          {on(i) && <circle cx={p.x} cy={p.y} r="20" fill="url(#bm-glow)" />}
          <circle cx={p.x} cy={p.y} r="10" fill={on(i) ? GOLD : '#0a1f3d'} stroke={GOLD} strokeWidth="1.6" />
          <text x={p.x} y={p.y + 3.8} textAnchor="middle" fontSize="11" fontWeight="800" fill={on(i) ? '#0a1f3d' : GOLD}>{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── Pictures for the six areas of biology (navy panel) ── */
export function AreaArt({ k, uid = 'aa' }: { k: string; uid?: string }) {
  const u = uid;
  let art: ReactNode = null;
  if (k === 'cells') art = <g transform="translate(60 60) scale(0.52)"><PlantCell id={`${u}-cell`} /></g>;
  if (k === 'genetics') art = <g transform="translate(60 8)"><Helix id={`${u}-dna`} h={104} amp={24} turns={1.4} rungs={10} width={4} node={3.2} /></g>;
  if (k === 'physiology') art = (
    <g>
      <defs>
        <radialGradient id={`${u}-heart`} cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#fecaca" /><stop offset="0.5" stopColor="#ef4444" /><stop offset="1" stopColor="#7f1d1d" /></radialGradient>
        <linearGradient id={`${u}-ao`} x1="0" x2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor={GOLD_D} /></linearGradient>
      </defs>
      <path d="M46 40 V16" stroke={BLUE} strokeWidth="7" strokeLinecap="round" />
      <path d="M64 44 C64 30 56 22 46 26" fill="none" stroke="#60a5fa" strokeWidth="6" strokeLinecap="round" />
      <path d="M56 44 C56 22 76 12 88 22 C92 26 92 32 90 36" fill="none" stroke={`url(#${u}-ao)`} strokeWidth="7" strokeLinecap="round" />
      <path d="M60 106 C34 90 22 72 24 56 C26 42 38 34 50 38 C55 40 58 44 60 48 C62 44 66 40 72 38 C84 34 96 42 96 56 C98 72 86 90 60 106 Z" fill={`url(#${u}-heart)`} />
      <path d="M62 50 C58 64 60 80 66 96 M70 52 C76 62 80 72 80 82" fill="none" stroke={GOLD} strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="40" cy="54" rx="7" ry="4.5" fill="#fff" fillOpacity="0.3" transform="rotate(-30 40 54)" />
    </g>);
  if (k === 'plants') art = (
    <g>
      <defs>
        <radialGradient id={`${u}-sun`} cx="0.4" cy="0.4" r="0.6"><stop offset="0" stopColor="#fff7d6" /><stop offset="0.6" stopColor={GOLD} /><stop offset="1" stopColor={GOLD_D} /></radialGradient>
      </defs>
      <g stroke={GOLD} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8">
        {[0, 45, 90, 135, 180, 225, 270, 315].map(d => <line key={d} x1={94 + 15 * Math.cos(d * Math.PI / 180)} y1={24 + 15 * Math.sin(d * Math.PI / 180)} x2={94 + 21 * Math.cos(d * Math.PI / 180)} y2={24 + 21 * Math.sin(d * Math.PI / 180)} />)}
      </g>
      <circle cx="94" cy="24" r="11" fill={`url(#${u}-sun)`} />
      <g transform="translate(50 66) rotate(-38) scale(0.5)"><LeafArt id={`${u}-leaf`} /></g>
      {[[86, 66, 4], [96, 78, 3], [84, 88, 2.4]].map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} fill="none" stroke={BLUE_L} strokeOpacity="0.8" strokeWidth="1.3" />)}
    </g>);
  if (k === 'ecology') art = (
    <g>
      <defs>
        <linearGradient id={`${u}-t1`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor={GOLD_D} /></linearGradient>
        <linearGradient id={`${u}-t2`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={BLUE_L} /><stop offset="1" stopColor="#2563eb" /></linearGradient>
        <linearGradient id={`${u}-t3`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#86efac" /><stop offset="1" stopColor="#15803d" /></linearGradient>
      </defs>
      <path d="M60 12 L78 44 H42 Z" fill={`url(#${u}-t1)`} />
      <path d="M40 48 H80 L94 76 H26 Z" fill={`url(#${u}-t2)`} fillOpacity="0.9" />
      <path d="M24 80 H96 L110 108 H10 Z" fill={`url(#${u}-t3)`} fillOpacity="0.9" />
      <circle cx="60" cy="33" r="3.2" fill="#0a1f3d" fillOpacity="0.55" />
      {[48, 60, 72].map(x => <circle key={x} cx={x} cy="64" r="2.8" fill="#0a1f3d" fillOpacity="0.45" />)}
      {[26, 38, 50, 62, 74, 86, 98, 32, 44, 56, 68, 80, 92].map((x, i) => <circle key={i} cx={x} cy={i < 7 ? 98 : 90} r="2.2" fill="#052e16" fillOpacity="0.45" />)}
    </g>);
  if (k === 'evolution') art = (
    <g>
      <defs>
        <linearGradient id={`${u}-br`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="108" y2="20"><stop offset="0" stopColor="#2563eb" /><stop offset="1" stopColor={BLUE_L} /></linearGradient>
        <radialGradient id={`${u}-nd`} cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor="#fff7d6" /><stop offset="0.6" stopColor={GOLD} /><stop offset="1" stopColor={GOLD_D} /></radialGradient>
      </defs>
      <path d="M26 110 Q60 104 94 110" fill="none" stroke={BLUE_L} strokeOpacity="0.4" strokeWidth="1.5" />
      <g fill="none" stroke={`url(#${u}-br)`} strokeLinecap="round">
        <path d="M60 106 V78" strokeWidth="6" />
        <path d="M60 80 C50 72 38 62 34 52 M60 80 C70 72 82 62 86 52" strokeWidth="4.5" />
        <path d="M34 54 C28 44 22 34 18 24 M34 54 C38 44 42 36 44 26 M86 54 C82 44 78 36 76 26 M86 54 C92 46 98 40 102 32" strokeWidth="3" />
      </g>
      {[[18, 22, 6], [44, 24, 5], [76, 24, 6.5], [102, 30, 5], [34, 53, 3.5], [86, 53, 3.5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={`url(#${u}-nd)`} />)}
      <circle cx="18" cy="22" r="10" fill="none" stroke={GOLD} strokeOpacity="0.25" />
    </g>);
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id={`${u}-halo`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#3b82f6" stopOpacity="0.28" /><stop offset="1" stopColor="#3b82f6" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill={`url(#${u}-halo)`} />
      {art}
    </svg>
  );
}

/* ── Small duotone icons for the four challenge cards (drawn on a navy circle) ── */
export function ChallengeIcon({ k }: { k: number }) {
  const s = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  let art: ReactNode = null;
  if (k === 0) art = ( /* labelling a cell: new words */
    <g {...s}>
      <circle cx="15" cy="26" r="10" stroke={BLUE_L} strokeWidth="2.2" fill={BLUE} fillOpacity="0.35" />
      <circle cx="13" cy="24" r="3.6" fill={GOLD} />
      <path d="M22 22 L28 16" stroke={GOLD} strokeWidth="1.6" />
      <rect x="27" y="9" width="17" height="11" rx="3" stroke={GOLD} strokeWidth="2.2" fill={GOLD} fillOpacity="0.2" />
      <path d="M30 15 H39" stroke={GOLD} strokeWidth="1.6" />
      <path d="M22 31 L28 35" stroke={BLUE} strokeWidth="1.6" />
      <rect x="27" y="30" width="17" height="11" rx="3" stroke={BLUE_L} strokeWidth="2.2" fill={BLUE} fillOpacity="0.2" />
      <path d="M30 35.5 H40" stroke={BLUE_L} strokeWidth="1.6" />
    </g>);
  if (k === 1) art = ( /* brain, lungs and heart joined: one question, several systems */
    <g {...s}>
      <path d="M24 12 L11 34 H37 Z" stroke={BLUE_L} strokeOpacity="0.8" strokeWidth="2" />
      <circle cx="24" cy="12" r="7.5" fill="#f9a8d4" />
      <path d="M20 11 q2 -3 4 0 q2 3 4 0 M21 15 q3 -2 6 0" stroke="#9d174d" strokeOpacity="0.6" strokeWidth="1.2" />
      <circle cx="11" cy="34" r="7.5" fill="#ef4444" />
      <path d="M8 33 c0 -2 2.5 -2.5 3 -0.5 c0.5 -2 3 -1.5 3 0.5 c0 2 -3 4 -3 4 c0 0 -3 -2 -3 -4z" fill="#fff" fillOpacity="0.9" />
      <circle cx="37" cy="34" r="7.5" fill="#3b82f6" />
      <path d="M35.5 30 c-2 1 -3 4 -2 7 c1.5 0.5 2.5 -0.5 2.5 -2z M38.5 30 c2 1 3 4 2 7 c-1.5 0.5 -2.5 -0.5 -2.5 -2z" fill="#fff" fillOpacity="0.9" />
    </g>);
  if (k === 2) art = ( /* one cell dividing into two, step by step */
    <g {...s}>
      <circle cx="9" cy="24" r="6.5" fill={BLUE} fillOpacity="0.35" stroke={BLUE_L} strokeWidth="2" />
      <circle cx="9" cy="24" r="2.4" fill={GOLD} />
      <path d="M17.5 24 C17.5 18 25 18 26 22 C27 18 34.5 18 34.5 24 C34.5 30 27 30 26 26 C25 30 17.5 30 17.5 24 Z" fill={BLUE} fillOpacity="0.35" stroke={BLUE_L} strokeWidth="2" />
      <circle cx="22" cy="24" r="1.8" fill={GOLD} /><circle cx="30" cy="24" r="1.8" fill={GOLD} />
      <circle cx="41" cy="17" r="4.8" fill={GOLD} fillOpacity="0.35" stroke={GOLD} strokeWidth="2" />
      <circle cx="41" cy="31" r="4.8" fill={GOLD} fillOpacity="0.35" stroke={GOLD} strokeWidth="2" />
      <g fill={GOLD} fillOpacity="0.9">
        <circle cx="9" cy="40" r="1.6" /><circle cx="26" cy="40" r="1.6" /><circle cx="41" cy="40" r="1.6" />
      </g>
      <path d="M9 40 H41" stroke={GOLD} strokeOpacity="0.5" strokeWidth="1" strokeDasharray="1.5 2.5" />
    </g>);
  if (k === 3) art = ( /* microscope */
    <g {...s}>
      <path d="M17 5 L26 21" stroke={GOLD} strokeWidth="6.5" />
      <path d="M14.5 4 L19.5 1.5" stroke="#fde68a" strokeWidth="3.5" />
      <path d="M26 22 L28 26" stroke={BLUE_L} strokeWidth="3" />
      <path d="M16 29 H34" stroke={BLUE_L} strokeWidth="3" />
      <path d="M29 14 C39 17 41 33 32 39" stroke={BLUE} strokeWidth="4" />
      <rect x="10" y="39" width="28" height="5" rx="2.5" fill={GOLD} />
      <circle cx="20" cy="33" r="2.6" fill="#86efac" />
    </g>);
  return <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-10 sm:h-10" aria-hidden="true">{art}</svg>;
}
