// Original full-body SVG hunter characters for all 28 animal-letter games.
// Every hunter is a drawn character (body, head, ears/beak/trunk, tail,
// legs/wings/fins and species markings) — never an emoji on a generic
// round body. Each holds the bow with a paw/wing/fin, carries the quiver
// behind its back, and reloads a fresh arrow from that quiver.

export type ArrowPhase = 'ready' | 'flying' | 'reloading';

type Kind =
  | 'lion' | 'duck' | 'crocodile' | 'fox' | 'camel' | 'horse' | 'sheep'
  | 'bear' | 'wolf' | 'raccoon' | 'giraffe' | 'fish' | 'chimp' | 'falcon'
  | 'frog' | 'peacock' | 'antelope' | 'sparrow' | 'gazelle' | 'elephant'
  | 'monkey' | 'dog' | 'stork' | 'goat' | 'bee' | 'hoopoe' | 'goose' | 'dove';

interface Spec {
  kind: Kind; body: string; belly: string; accent: string; dark: string;
  arm: string; headY?: number; headR?: number; bodyRx?: number; bodyRy?: number;
}

export const HUNTER_SPECS: Record<string, Spec> = {
  'ا': { kind: 'lion', body: '#f59e0b', belly: '#fef3c7', accent: '#b45309', dark: '#92400e', arm: '#d97706' },
  'ب': { kind: 'duck', body: '#facc15', belly: '#fef9c3', accent: '#f97316', dark: '#a16207', arm: '#eab308' },
  'ت': { kind: 'crocodile', body: '#22c55e', belly: '#fef9c3', accent: '#16a34a', dark: '#15803d', arm: '#16a34a' },
  'ث': { kind: 'fox', body: '#f97316', belly: '#fff7ed', accent: '#ea580c', dark: '#7c2d12', arm: '#ea580c' },
  'ج': { kind: 'camel', body: '#e7b958', belly: '#fde68a', accent: '#b45309', dark: '#92400e', arm: '#d9a441', headY: 42, headR: 24 },
  'ح': { kind: 'horse', body: '#b45309', belly: '#fed7aa', accent: '#431407', dark: '#431407', arm: '#92400e', headY: 50, headR: 27 },
  'خ': { kind: 'sheep', body: '#f8fafc', belly: '#ffffff', accent: '#cbd5e1', dark: '#475569', arm: '#e2e8f0' },
  'د': { kind: 'bear', body: '#92400e', belly: '#fde68a', accent: '#78350f', dark: '#451a03', arm: '#78350f', bodyRx: 37 },
  'ذ': { kind: 'wolf', body: '#64748b', belly: '#e2e8f0', accent: '#475569', dark: '#1e293b', arm: '#475569' },
  'ر': { kind: 'raccoon', body: '#78716c', belly: '#e7e5e4', accent: '#44403c', dark: '#292524', arm: '#57534e' },
  'ز': { kind: 'giraffe', body: '#fbbf24', belly: '#fef3c7', accent: '#b45309', dark: '#92400e', arm: '#f59e0b', headY: 34, headR: 23 },
  'س': { kind: 'fish', body: '#fb923c', belly: '#ffedd5', accent: '#f43f5e', dark: '#9a3412', arm: '#f97316', bodyRx: 36, bodyRy: 43 },
  'ش': { kind: 'chimp', body: '#78350f', belly: '#fcd9b8', accent: '#451a03', dark: '#451a03', arm: '#78350f' },
  'ص': { kind: 'falcon', body: '#78716c', belly: '#fef3c7', accent: '#44403c', dark: '#292524', arm: '#57534e' },
  'ض': { kind: 'frog', body: '#22c55e', belly: '#dcfce7', accent: '#16a34a', dark: '#14532d', arm: '#16a34a', bodyRx: 38, bodyRy: 34, headY: 62, headR: 30 },
  'ط': { kind: 'peacock', body: '#0d9488', belly: '#99f6e4', accent: '#2563eb', dark: '#134e4a', arm: '#0f766e', headY: 46, headR: 24 },
  'ظ': { kind: 'antelope', body: '#d6a05a', belly: '#fef3c7', accent: '#92400e', dark: '#78350f', arm: '#c28a45', headY: 50, headR: 26 },
  'ع': { kind: 'sparrow', body: '#b45309', belly: '#fef3c7', accent: '#92400e', dark: '#451a03', arm: '#92400e', bodyRx: 33, bodyRy: 38 },
  'غ': { kind: 'gazelle', body: '#e7c07a', belly: '#fff7ed', accent: '#92400e', dark: '#78350f', arm: '#d9ab5e', headY: 50, headR: 26 },
  'ف': { kind: 'elephant', body: '#94a3b8', belly: '#e2e8f0', accent: '#cbd5e1', dark: '#475569', arm: '#7c8da6', bodyRx: 38, headR: 31 },
  'ق': { kind: 'monkey', body: '#b45309', belly: '#fde68a', accent: '#92400e', dark: '#451a03', arm: '#92400e' },
  'ك': { kind: 'dog', body: '#d99a4e', belly: '#fff7ed', accent: '#92400e', dark: '#451a03', arm: '#c47f35' },
  'ل': { kind: 'stork', body: '#f8fafc', belly: '#ffffff', accent: '#1f2937', dark: '#111827', arm: '#e2e8f0', headY: 36, headR: 22, bodyRy: 36 },
  'م': { kind: 'goat', body: '#e7e5e4', belly: '#ffffff', accent: '#a8a29e', dark: '#57534e', arm: '#d6d3d1' },
  'ن': { kind: 'bee', body: '#facc15', belly: '#fde047', accent: '#1f2937', dark: '#111827', arm: '#eab308', bodyRx: 36, bodyRy: 40 },
  'ه': { kind: 'hoopoe', body: '#fb923c', belly: '#ffedd5', accent: '#1f2937', dark: '#7c2d12', arm: '#f97316', headY: 52, headR: 26 },
  'و': { kind: 'goose', body: '#f8fafc', belly: '#ffffff', accent: '#f97316', dark: '#64748b', arm: '#e2e8f0', headY: 40, headR: 23 },
  'ي': { kind: 'dove', body: '#cbd5e1', belly: '#ffffff', accent: '#94a3b8', dark: '#475569', arm: '#aebdd0', headY: 50, headR: 25 },
};

const INK = '#1f2937';

function Eyes({ x = 74, y = 50, two = true }: { x?: number; y?: number; two?: boolean }) {
  return (
    <g>
      {two && <><circle cx={x - 20} cy={y} r="4.6" fill={INK} /><circle cx={x - 18.4} cy={y - 1.6} r="1.6" fill="#fff" /></>}
      <circle cx={x} cy={y} r="5" fill={INK} /><circle cx={x + 1.7} cy={y - 1.7} r="1.8" fill="#fff" />
    </g>
  );
}
function Cheek({ x = 88, y = 64 }: { x?: number; y?: number }) {
  return <circle cx={x} cy={y} r="5.5" fill="#fda4af" opacity="0.8" />;
}

/** Tail / back appendage, drawn behind the body. */
function Tail({ s }: { s: Spec }) {
  switch (s.kind) {
    case 'lion': return <g><path d="M34 122 Q6 118 10 88" fill="none" stroke={s.body} strokeWidth="9" strokeLinecap="round" /><circle cx="11" cy="84" r="11" fill={s.accent} /></g>;
    case 'duck': case 'goose': case 'dove': return <path d="M30 96 L6 78 L14 104 L4 112 L32 118 Z" fill={s.accent} opacity="0.9" />;
    case 'crocodile': return <path d="M30 130 Q2 118 8 94 Q26 112 44 122 Z" fill={s.accent} />;
    case 'fox': case 'wolf': return <g><path d="M34 134 Q-4 118 8 76 Q34 96 48 122 Z" fill={s.body} /><path d="M14 128 Q2 112 8 94 Q22 110 30 124Z" fill={s.belly} /></g>;
    case 'camel': case 'giraffe': case 'antelope': case 'gazelle': case 'goat':
      return <g><path d="M32 104 Q14 116 18 140" fill="none" stroke={s.body} strokeWidth="7" strokeLinecap="round" /><circle cx="18" cy="143" r="7" fill={s.dark} /></g>;
    case 'horse': return <path d="M36 84 Q8 96 14 142 Q26 150 34 140 Q28 108 44 92 Z" fill={s.accent} />;
    case 'sheep': return <g fill={s.body}><circle cx="26" cy="104" r="13" /><circle cx="20" cy="118" r="11" /></g>;
    case 'bear': case 'raccoon': return <circle cx="27" cy="122" r="13" fill={s.accent} />;
    case 'fish': return <path d="M32 108 L4 82 Q12 108 4 134 Z" fill={s.accent} opacity="0.9" />;
    case 'chimp': case 'monkey': return <path d="M32 126 Q2 124 8 96 Q12 78 28 84" fill="none" stroke={s.body} strokeWidth="8" strokeLinecap="round" />;
    case 'falcon': case 'sparrow': case 'hoopoe': return <path d="M34 116 L8 140 L24 144 L16 154 L42 138 Z" fill={s.accent} />;
    case 'frog': return null;
    case 'peacock': return (
      <g>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (-70 + i * 32) * (Math.PI / 180);
          const x = 44 + Math.sin(a) * 52; const y = 118 - Math.cos(a) * 78;
          return (
            <g key={i}>
              <line x1="44" y1="118" x2={x} y2={y} stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
              <ellipse cx={x} cy={y} rx="10" ry="14" fill="#16a34a" transform={`rotate(${i * 32 - 64} ${x} ${y})`} />
              <ellipse cx={x} cy={y} rx="5.5" ry="8" fill="#2563eb" transform={`rotate(${i * 32 - 64} ${x} ${y})`} />
              <circle cx={x} cy={y} r="2.6" fill="#facc15" />
            </g>
          );
        })}
      </g>
    );
    case 'elephant': return <g><path d="M30 102 Q14 118 20 140" fill="none" stroke={s.body} strokeWidth="7" strokeLinecap="round" /><circle cx="20" cy="143" r="6" fill={s.dark} /></g>;
    case 'dog': return <path d="M34 120 Q8 116 12 90" fill="none" stroke={s.body} strokeWidth="10" strokeLinecap="round" />;
    case 'stork': return <path d="M32 112 L8 128 L34 132 Z" fill={s.accent} />;
    case 'bee': return <path d="M28 112 L8 122 L28 132 Z" fill={s.accent} />;
    default: return null;
  }
}

/** Legs / feet / fins under the body. */
function Legs({ s }: { s: Spec }) {
  const foot = (cx: number, fill: string) => <ellipse key={cx} cx={cx} cy="148" rx="15" ry="8" fill={fill} />;
  switch (s.kind) {
    case 'duck': case 'goose': case 'frog':
      return <g fill="#f97316"><path d="M30 146 h30 l-8 8 H34 Z" /><path d="M68 146 h30 l-8 8 H72 Z" /></g>;
    case 'falcon': case 'sparrow': case 'hoopoe': case 'dove': case 'peacock':
      return <g stroke="#f59e0b" strokeWidth="4" strokeLinecap="round"><path d="M48 140 v8 M40 150 h16 M76 140 v8 M68 150 h16" fill="none" /></g>;
    case 'stork':
      return <g stroke="#f97316" strokeWidth="5" strokeLinecap="round"><path d="M50 136 v14 M40 152 h20 M76 136 v14 M66 152 h20" fill="none" /></g>;
    case 'fish':
      return <g fill={s.accent}><path d="M44 142 q-8 12 4 13 q10 -4 6 -13Z" /><path d="M74 142 q-2 13 10 12 q8 -6 0 -14Z" /></g>;
    case 'bee':
      return <g stroke={INK} strokeWidth="5" strokeLinecap="round"><path d="M46 140 l-6 10 M78 140 l6 10" fill="none" /></g>;
    case 'sheep': case 'goat': case 'camel': case 'giraffe': case 'antelope': case 'gazelle': case 'horse':
      return <g>{[44, 78].map((cx) => <g key={cx}><rect x={cx - 6} y="132" width="12" height="18" rx="5" fill={s.body} /><rect x={cx - 7} y="146" width="14" height="8" rx="3" fill={s.dark} /></g>)}</g>;
    case 'elephant':
      return <g>{[42, 80].map((cx) => <g key={cx}><rect x={cx - 11} y="128" width="22" height="24" rx="8" fill={s.body} /><circle cx={cx - 5} cy="149" r="3" fill="#fff" /><circle cx={cx + 4} cy="149" r="3" fill="#fff" /></g>)}</g>;
    default:
      return <g>{foot(42, s.accent)}{foot(80, s.accent)}</g>;
  }
}

/** Ears, horns, mane, crest, antennae — behind/above the head. */
function Headgear({ s, hy, hr }: { s: Spec; hy: number; hr: number }) {
  const cx = 66;
  switch (s.kind) {
    case 'lion': return (
      <g fill={s.accent}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <circle key={i} cx={cx + Math.cos(a) * (hr + 4)} cy={hy + Math.sin(a) * (hr + 4)} r="13" />;
        })}
        <circle cx={cx} cy={hy} r={hr + 7} />
      </g>
    );
    case 'fox': case 'wolf': return (
      <g>
        <path d={`M${cx - 24} ${hy - 14} L${cx - 32} ${hy - 48} L${cx - 2} ${hy - 28} Z`} fill={s.body} />
        <path d={`M${cx + 14} ${hy - 26} L${cx + 28} ${hy - 52} L${cx + 32} ${hy - 14} Z`} fill={s.body} />
        <path d={`M${cx - 21} ${hy - 20} L${cx - 26} ${hy - 40} L${cx - 8} ${hy - 27} Z`} fill={s.dark} />
        <path d={`M${cx + 18} ${hy - 26} L${cx + 26} ${hy - 43} L${cx + 28} ${hy - 20} Z`} fill={s.dark} />
      </g>
    );
    case 'bear': case 'raccoon': case 'chimp': case 'monkey': return (
      <g>
        <circle cx={cx - 26} cy={hy - 20} r="13" fill={s.body} /><circle cx={cx + 26} cy={hy - 20} r="13" fill={s.body} />
        <circle cx={cx - 26} cy={hy - 20} r="6.5" fill={s.belly} /><circle cx={cx + 26} cy={hy - 20} r="6.5" fill={s.belly} />
      </g>
    );
    case 'horse': return (
      <g>
        <path d={`M${cx - 16} ${hy - 20} L${cx - 22} ${hy - 46} L${cx - 2} ${hy - 28} Z`} fill={s.body} />
        <path d={`M${cx + 8} ${hy - 26} L${cx + 14} ${hy - 50} L${cx + 24} ${hy - 24} Z`} fill={s.body} />
        <path d={`M${cx - 28} ${hy - 30} Q${cx - 40} ${hy + 30} ${cx - 24} ${hy + 66} Q${cx - 8} ${hy + 30} ${cx - 14} ${hy - 24} Z`} fill={s.accent} />
        <path d={`M${cx - 12} ${hy - 34} Q${cx + 8} ${hy - 44} ${cx + 16} ${hy - 26} Q${cx} ${hy - 20} ${cx - 12} ${hy - 34}Z`} fill={s.accent} />
      </g>
    );
    case 'camel': return (
      <g fill={s.body}>
        <circle cx={cx - 18} cy={hy - 18} r="9" /><circle cx={cx + 14} cy={hy - 22} r="9" />
        <path d={`M${cx - 14} ${hy - 22} q6 -12 14 -6 q-4 10 -14 6Z`} fill={s.accent} />
      </g>
    );
    case 'sheep': return (
      <g fill="#ffffff">
        {([[-24, -14], [-12, -26], [4, -30], [20, -24], [28, -10], [-30, 0]] as [number, number][]).map(([dx, dy], i) =>
          <circle key={i} cx={cx + dx} cy={hy + dy} r="13" />)}
        <ellipse cx={cx - 32} cy={hy + 6} rx="12" ry="7" fill={s.dark} transform={`rotate(35 ${cx - 32} ${hy + 6})`} />
        <ellipse cx={cx + 32} cy={hy + 6} rx="12" ry="7" fill={s.dark} transform={`rotate(-35 ${cx + 32} ${hy + 6})`} />
      </g>
    );
    case 'giraffe': return (
      <g>
        <path d={`M${cx - 14} ${hy - 16} v-16 M${cx + 12} ${hy - 18} v-16`} stroke={s.body} strokeWidth="7" strokeLinecap="round" />
        <circle cx={cx - 14} cy={hy - 36} r="7" fill={s.accent} /><circle cx={cx + 12} cy={hy - 38} r="7" fill={s.accent} />
        <ellipse cx={cx - 28} cy={hy - 8} rx="12" ry="7" fill={s.body} transform={`rotate(30 ${cx - 28} ${hy - 8})`} />
        <ellipse cx={cx + 28} cy={hy - 8} rx="12" ry="7" fill={s.body} transform={`rotate(-30 ${cx + 28} ${hy - 8})`} />
      </g>
    );
    case 'antelope': case 'gazelle': return (
      <g fill="none" stroke={s.dark} strokeWidth="6" strokeLinecap="round">
        <path d={`M${cx - 14} ${hy - 20} Q${cx - 30} ${hy - 52} ${cx - 16} ${hy - 66}`} />
        <path d={`M${cx + 12} ${hy - 22} Q${cx + 6} ${hy - 56} ${cx + 22} ${hy - 68}`} />
      </g>
    );
    case 'goat': return (
      <g>
        <path d={`M${cx - 16} ${hy - 18} Q${cx - 36} ${hy - 44} ${cx - 20} ${hy - 58}`} fill="none" stroke={s.accent} strokeWidth="8" strokeLinecap="round" />
        <path d={`M${cx + 14} ${hy - 20} Q${cx + 4} ${hy - 50} ${cx + 24} ${hy - 60}`} fill="none" stroke={s.accent} strokeWidth="8" strokeLinecap="round" />
        <ellipse cx={cx - 32} cy={hy} rx="13" ry="7" fill={s.body} transform={`rotate(40 ${cx - 32} ${hy})`} />
        <ellipse cx={cx + 32} cy={hy} rx="13" ry="7" fill={s.body} transform={`rotate(-40 ${cx + 32} ${hy})`} />
      </g>
    );
    case 'dog': return (
      <g fill={s.accent}>
        <ellipse cx={cx - 30} cy={hy + 2} rx="12" ry="24" transform={`rotate(14 ${cx - 30} ${hy + 2})`} />
        <ellipse cx={cx + 30} cy={hy + 2} rx="12" ry="24" transform={`rotate(-14 ${cx + 30} ${hy + 2})`} />
      </g>
    );
    case 'elephant': return (
      <g>
        <ellipse cx={cx - 30} cy={hy + 8} rx="19" ry="26" fill={s.accent} />
        <ellipse cx={cx - 30} cy={hy + 8} rx="11" ry="17" fill="#fbcfe8" />
      </g>
    );
    case 'peacock': return (
      <g stroke={s.body} strokeWidth="3.5" strokeLinecap="round">
        <path d={`M${cx} ${hy - 20} v-18 M${cx - 8} ${hy - 18} l-8 -15 M${cx + 8} ${hy - 18} l8 -15`} fill="none" />
        <circle cx={cx} cy={hy - 42} r="5" fill="#2563eb" stroke="none" />
        <circle cx={cx - 17} cy={hy - 36} r="5" fill="#2563eb" stroke="none" />
        <circle cx={cx + 17} cy={hy - 36} r="5" fill="#2563eb" stroke="none" />
      </g>
    );
    case 'hoopoe': return (
      <g>
        {[-26, -13, 0, 13, 26].map((dx, i) => (
          <path key={i} d={`M${cx + dx * 0.5} ${hy - 18} L${cx + dx} ${hy - 48 + Math.abs(dx) * 0.5} L${cx + dx * 0.5 + 9} ${hy - 16} Z`}
            fill={s.body} stroke={s.dark} strokeWidth="2" />
        ))}
      </g>
    );
    case 'bee': return (
      <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
        <path d={`M${cx - 10} ${hy - 24} Q${cx - 22} ${hy - 44} ${cx - 34} ${hy - 42}`} />
        <path d={`M${cx + 10} ${hy - 24} Q${cx + 20} ${hy - 46} ${cx + 34} ${hy - 44}`} />
        <circle cx={cx - 36} cy={hy - 42} r="6" fill={INK} stroke="none" />
        <circle cx={cx + 36} cy={hy - 44} r="6" fill={INK} stroke="none" />
      </g>
    );
    case 'duck': return <path d={`M${cx - 6} ${hy - 28} q4 -14 16 -16 q-2 12 -10 18Z`} fill={s.body} />;
    case 'sparrow': return <path d={`M${cx - 28} ${hy - 12} Q${cx} ${hy - 40} ${cx + 28} ${hy - 12} Q${cx} ${hy - 24} ${cx - 28} ${hy - 12}Z`} fill={s.dark} />;
    default: return null;
  }
}

/** Face: muzzle, beak, trunk, mask, markings. Head centre (66, hy). */
function Face({ s, hy }: { s: Spec; hy: number }) {
  const cx = 66;
  switch (s.kind) {
    case 'crocodile': return (
      <g>
        <path d={`M${cx - 26} ${hy + 8} L118 ${hy + 12} Q132 ${hy + 16} 126 ${hy + 28} Q120 ${hy + 38} 96 ${hy + 38} L${cx - 18} ${hy + 42} Q${cx - 30} ${hy + 26} ${cx - 26} ${hy + 8}Z`} fill={s.body} />
        <path d={`M${cx - 4} ${hy + 38} l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 9 l6 -8`} fill="#fff" />
        <circle cx={cx - 8} cy={hy - 18} r="13" fill={s.body} /><circle cx={cx - 8} cy={hy - 18} r="8" fill="#fff" />
        <circle cx={cx - 6} cy={hy - 18} r="4" fill={INK} /><circle cx={cx - 4.5} cy={hy - 20} r="1.6" fill="#fff" />
        <circle cx="112" cy={hy + 18} r="3" fill={s.dark} />
      </g>
    );
    case 'duck': case 'goose': return (
      <g>
        <ellipse cx={cx + 34} cy={hy + 8} rx="21" ry="11" fill="#f97316" />
        <path d={`M${cx + 16} ${hy + 8} h36`} stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
        <Eyes x={cx + 10} y={hy - 6} /><Cheek x={cx + 2} y={hy + 12} />
      </g>
    );
    case 'stork': return (
      <g>
        <path d={`M${cx + 14} ${hy + 2} L124 ${hy + 18} L${cx + 12} ${hy + 14} Z`} fill="#f97316" />
        <Eyes x={cx + 8} y={hy - 4} /><Cheek x={cx} y={hy + 12} />
      </g>
    );
    case 'hoopoe': return (
      <g>
        <path d={`M${cx + 16} ${hy + 4} Q112 ${hy + 16} 122 ${hy + 34} Q96 ${hy + 22} ${cx + 12} ${hy + 14} Z`} fill={INK} />
        <Eyes x={cx + 8} y={hy - 4} /><Cheek x={cx} y={hy + 12} />
      </g>
    );
    case 'falcon': return (
      <g>
        <path d={`M${cx - 24} ${hy - 14} Q${cx} ${hy - 30} ${cx + 26} ${hy - 12} L${cx + 18} ${hy + 6} Q${cx} ${hy - 8} ${cx - 18} ${hy + 4} Z`} fill={s.accent} />
        <path d={`M${cx + 14} ${hy + 2} Q${cx + 40} ${hy + 6} ${cx + 30} ${hy + 24} Q${cx + 22} ${hy + 14} ${cx + 12} ${hy + 14} Z`} fill="#f59e0b" />
        <Eyes x={cx + 8} y={hy - 2} />
      </g>
    );
    case 'sparrow': case 'dove': case 'peacock': return (
      <g>
        <path d={`M${cx + 16} ${hy + 2} L${cx + 38} ${hy + 10} L${cx + 16} ${hy + 18} Z`} fill={s.kind === 'dove' ? '#f472b6' : '#f59e0b'} />
        <Eyes x={cx + 8} y={hy - 4} /><Cheek x={cx} y={hy + 12} />
      </g>
    );
    case 'elephant': return (
      <g>
        <path d={`M${cx + 18} ${hy + 6} Q${cx + 44} ${hy + 26} ${cx + 34} ${hy + 58} Q${cx + 28} ${hy + 68} ${cx + 18} ${hy + 60} Q${cx + 26} ${hy + 34} ${cx + 8} ${hy + 16} Z`} fill={s.body} />
        <path d={`M${cx + 10} ${hy + 26} q10 12 4 26`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <Eyes x={cx + 6} y={hy - 6} /><Cheek x={cx - 4} y={hy + 12} />
      </g>
    );
    case 'frog': return (
      <g>
        <circle cx={cx - 18} cy={hy - 26} r="13" fill={s.body} /><circle cx={cx + 18} cy={hy - 26} r="13" fill={s.body} />
        <circle cx={cx - 18} cy={hy - 26} r="8" fill="#fff" /><circle cx={cx + 18} cy={hy - 26} r="8" fill="#fff" />
        <circle cx={cx - 16} cy={hy - 26} r="4" fill={INK} /><circle cx={cx + 20} cy={hy - 26} r="4" fill={INK} />
        <path d={`M${cx - 20} ${hy + 10} Q${cx + 4} ${hy + 26} ${cx + 26} ${hy + 8}`} fill="none" stroke={s.dark} strokeWidth="4" strokeLinecap="round" />
        <circle cx={cx - 26} cy={hy + 8} r="6" fill="#fda4af" opacity="0.85" /><circle cx={cx + 30} cy={hy + 8} r="6" fill="#fda4af" opacity="0.85" />
      </g>
    );
    case 'raccoon': return (
      <g>
        <path d={`M${cx - 28} ${hy - 8} Q${cx} ${hy - 22} ${cx + 30} ${hy - 6} L${cx + 24} ${hy + 12} Q${cx} ${hy} ${cx - 24} ${hy + 12} Z`} fill={s.dark} />
        <circle cx={cx - 12} cy={hy - 2} r="5" fill="#fff" /><circle cx={cx + 14} cy={hy - 2} r="5" fill="#fff" />
        <circle cx={cx - 12} cy={hy - 2} r="2.6" fill={INK} /><circle cx={cx + 14} cy={hy - 2} r="2.6" fill={INK} />
        <ellipse cx={cx + 8} cy={hy + 18} rx="15" ry="10" fill={s.belly} />
        <circle cx={cx + 16} cy={hy + 14} r="4.5" fill={INK} />
      </g>
    );
    case 'chimp': case 'monkey': return (
      <g>
        <ellipse cx={cx + 2} cy={hy + 2} rx="24" ry="22" fill={s.belly} />
        <ellipse cx={cx + 8} cy={hy + 14} rx="15" ry="10" fill="#fde68a" />
        <circle cx={cx + 4} cy={hy + 10} r="2.4" fill={s.dark} /><circle cx={cx + 14} cy={hy + 10} r="2.4" fill={s.dark} />
        <path d={`M${cx} ${hy + 20} Q${cx + 9} ${hy + 25} ${cx + 18} ${hy + 19}`} fill="none" stroke={s.dark} strokeWidth="3" strokeLinecap="round" />
        <Eyes x={cx + 12} y={hy - 8} />
      </g>
    );
    case 'fish': return (
      <g>
        <circle cx={cx + 12} cy={hy - 2} r="6" fill="#fff" /><circle cx={cx + 14} cy={hy - 2} r="3.4" fill={INK} />
        <ellipse cx={cx + 26} cy={hy + 16} rx="9" ry="7" fill="#f43f5e" />
        <path d={`M${cx - 22} ${hy + 22} Q${cx - 12} ${hy + 4} ${cx - 22} ${hy - 16}`} fill="none" stroke={s.accent} strokeWidth="4" strokeLinecap="round" />
        <Cheek x={cx + 2} y={hy + 14} />
      </g>
    );
    case 'bee': return (
      <g>
        <Eyes x={cx + 14} y={hy - 4} />
        <path d={`M${cx + 2} ${hy + 14} Q${cx + 12} ${hy + 21} ${cx + 22} ${hy + 13}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <Cheek x={cx - 2} y={hy + 12} />
      </g>
    );
    case 'sheep': return (
      <g>
        <ellipse cx={cx + 4} cy={hy + 8} rx="21" ry="24" fill={s.dark} />
        <circle cx={cx - 4} cy={hy} r="4.6" fill="#fff" /><circle cx={cx + 14} cy={hy} r="4.6" fill="#fff" />
        <circle cx={cx - 4} cy={hy} r="2.4" fill={INK} /><circle cx={cx + 14} cy={hy} r="2.4" fill={INK} />
        <ellipse cx={cx + 8} cy={hy + 18} rx="9" ry="6" fill="#64748b" />
      </g>
    );
    case 'goat': return (
      <g>
        <ellipse cx={cx + 12} cy={hy + 14} rx="17" ry="13" fill="#ffffff" />
        <circle cx={cx + 20} cy={hy + 10} r="3" fill={s.dark} />
        <path d={`M${cx + 6} ${hy + 26} l4 16 l6 -14 l4 12 l2 -18Z`} fill={s.accent} />
        <Eyes x={cx + 10} y={hy - 6} />
      </g>
    );
    default: {
      // Muzzle animals: lion, fox, camel, horse, bear, wolf, giraffe,
      // antelope, gazelle, dog.
      const long = s.kind === 'horse' || s.kind === 'camel' || s.kind === 'giraffe';
      return (
        <g>
          <ellipse cx={cx + (long ? 26 : 20)} cy={hy + 12} rx={long ? 20 : 17} ry={long ? 13 : 12} fill={s.belly} />
          <ellipse cx={cx + (long ? 40 : 32)} cy={hy + 8} rx="6" ry="4.6" fill={INK} />
          <path d={`M${cx + 18} ${hy + 20} Q${cx + 28} ${hy + 25} ${cx + 36} ${hy + 18}`} fill="none" stroke={s.dark} strokeWidth="3" strokeLinecap="round" />
          {s.kind === 'dog' && <ellipse cx={cx - 12} cy={hy - 8} rx="13" ry="11" fill={s.accent} opacity="0.55" />}
          {s.kind === 'gazelle' && <path d={`M${cx + 2} ${hy - 2} Q${cx + 16} ${hy + 8} ${cx + 24} ${hy + 18}`} fill="none" stroke={s.accent} strokeWidth="4" strokeLinecap="round" />}
          <Eyes x={cx + 10} y={hy - 6} />
          <Cheek x={cx - 2} y={hy + 12} />
        </g>
      );
    }
  }
}

/** Body markings / wing, over the belly. */
function Markings({ s }: { s: Spec }) {
  switch (s.kind) {
    case 'bee': return (
      <g fill={INK}>
        <path d="M38 92 Q62 102 92 92 L94 106 Q62 116 36 106 Z" />
        <path d="M36 120 Q62 130 94 120 L92 134 Q62 143 38 134 Z" />
      </g>
    );
    case 'giraffe': return (
      <g fill={s.accent} opacity="0.85">
        <circle cx="44" cy="96" r="8" /><circle cx="78" cy="88" r="6" /><circle cx="52" cy="126" r="7" />
        <circle cx="84" cy="120" r="5" /><circle cx="58" cy="70" r="5" /><circle cx="66" cy="52" r="4" />
      </g>
    );
    case 'sheep': return (
      <g fill="#ffffff">
        {([[-26, 88], [-8, 80], [12, 82], [28, 94], [-30, 112], [30, 118], [-14, 134], [16, 136]] as [number, number][]).map(([dx, y], i) =>
          <circle key={i} cx={62 + dx} cy={y} r="15" />)}
      </g>
    );
    case 'fish': return (
      <g fill="none" stroke={s.accent} strokeWidth="3.5" opacity="0.75">
        <path d="M44 92 q10 10 0 20 M62 88 q10 10 0 20 M44 116 q10 10 0 20 M62 112 q10 10 0 20" />
      </g>
    );
    case 'duck': case 'goose': case 'dove': case 'sparrow': case 'falcon': case 'stork': case 'hoopoe': case 'peacock': {
      const wing = s.kind === 'duck' ? '#f59e0b' : s.kind === 'peacock' ? '#0f766e' : s.accent;
      return (
        <g>
          <path d="M40 92 Q74 84 82 112 Q66 138 42 128 Q30 108 40 92Z" fill={wing} opacity="0.92" />
          <path d="M46 102 Q66 98 74 112 M46 116 Q62 112 70 122" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
          {s.kind === 'hoopoe' && <path d="M40 108 Q60 102 80 110" fill="none" stroke="#fff" strokeWidth="6" />}
        </g>
      );
    }
    case 'camel': return <g><path d="M32 88 Q40 58 62 64 Q78 58 88 84 Q60 98 32 88Z" fill={s.body} stroke={s.accent} strokeWidth="3" /><path d="M44 74 Q58 64 72 72" fill="none" stroke={s.accent} strokeWidth="3" strokeLinecap="round" /></g>;
    case 'gazelle': return <path d="M36 104 Q62 96 92 104 L92 114 Q62 106 36 114Z" fill={s.accent} opacity="0.8" />;
    case 'raccoon': return (
      <g fill="none" stroke={s.dark} strokeWidth="5" opacity="0.8">
        <path d="M18 108 q10 6 18 2 M16 122 q10 6 18 2" />
      </g>
    );
    default: return null;
  }
}

/** Neck for long-necked hunters, behind head and body. */
function Neck({ s, hy }: { s: Spec; hy: number }) {
  if (s.kind === 'giraffe' || s.kind === 'stork' || s.kind === 'goose' || s.kind === 'peacock') {
    return <path d={`M52 ${hy + 14} L78 ${hy + 14} L84 104 L46 104 Z`} fill={s.body} />;
  }
  if (s.kind === 'camel') {
    return <path d={`M48 ${hy + 16} Q44 84 56 104 L84 100 Q70 70 76 ${hy + 18} Z`} fill={s.body} />;
  }
  return null;
}

export function HunterCharacterSvg({ letter, withBowArm = false }: {
  letter: string; withBowArm?: boolean;
}) {
  const s = HUNTER_SPECS[letter] ?? HUNTER_SPECS['ب']!;
  const hy = s.headY ?? 56;
  const hr = s.headR ?? 29;
  const isBird = ['duck', 'falcon', 'sparrow', 'stork', 'hoopoe', 'goose', 'dove', 'peacock'].includes(s.kind);
  return (
    <g data-testid="catch-hunter-character" data-letter={letter} data-animal-kind={s.kind}>
      <Tail s={s} />
      {s.kind === 'bee' && (
        <g fill="#bae6fd" opacity="0.85">
          <ellipse cx="34" cy="84" rx="26" ry="13" transform="rotate(-32 34 84)" />
          <ellipse cx="92" cy="80" rx="24" ry="12" transform="rotate(28 92 80)" />
        </g>
      )}
      {s.kind === 'fish' && <path d="M48 72 Q62 48 82 66 Q66 78 48 72Z" fill={s.accent} />}
      <Neck s={s} hy={hy} />
      <Legs s={s} />
      <ellipse cx="60" cy="108" rx={s.bodyRx ?? 34} ry={s.bodyRy ?? 38} fill={s.body}
        stroke={['sheep', 'goose', 'stork', 'goat'].includes(s.kind) ? '#94a3b8' : 'none'} strokeWidth="2.5" />
      <ellipse cx="68" cy="116" rx="19" ry="27" fill={s.belly} />
      <Markings s={s} />
      <Headgear s={s} hy={hy} hr={hr} />
      {s.kind !== 'crocodile' && (
        <ellipse cx="66" cy={hy} rx={hr} ry={hr - 2} fill={s.kind === 'sheep' ? s.dark : s.body}
          stroke={['goose', 'stork', 'goat'].includes(s.kind) ? '#94a3b8' : 'none'} strokeWidth="2.5" />
      )}
      {s.kind === 'crocodile' && (
        <path d={`M38 ${hy + 16} Q34 ${hy - 16} 62 ${hy - 22} L96 ${hy - 16} Q108 ${hy} 96 ${hy + 12} L52 ${hy + 24} Q40 ${hy + 26} 38 ${hy + 16}Z`} fill={s.body} />
      )}
      <Face s={s} hy={hy} />
      {withBowArm ? (
        <g>
          <path d="M84 96 Q104 86 116 77" fill="none" stroke={s.arm} strokeWidth="13" strokeLinecap="round" />
          <circle cx="116" cy="77" r="7.5" fill={s.arm} />
          {isBird && <path d="M84 96 Q100 88 112 80 L104 98 Q92 104 84 96Z" fill={s.accent} opacity="0.9" />}
          {s.kind === 'fish' && <path d="M84 96 Q104 84 116 77 L106 96 Q94 104 84 96Z" fill={s.accent} />}
        </g>
      ) : (
        <path d="M84 98 Q96 112 90 126" fill="none" stroke={s.arm} strokeWidth="12" strokeLinecap="round" />
      )}
    </g>
  );
}

export function HunterSvg({ letter, phase, testIds = true }: {
  letter: string; phase: ArrowPhase; testIds?: boolean;
}) {
  const s = HUNTER_SPECS[letter] ?? HUNTER_SPECS['ب']!;
  const tid = (name: string) => (testIds ? name : undefined);
  return (
    <svg viewBox="0 0 170 160" className="catch-hunter-svg" aria-hidden="true">
      {/* Quiver (جعبة/كنانة) behind the back, spare arrows sticking out. */}
      <g className="catch-quiver" data-testid={tid('catch-quiver')}
        transform="translate(-8 -10) rotate(18 30 96) scale(1.18)">
        <line x1="22" y1="70" x2="18" y2="40" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M18 40 l-7 -3 l3 9 Z" fill="#38bdf8" /><path d="M18 40 l7 -4 l-2 10 Z" fill="#f472b6" />
        <line x1="32" y1="70" x2="32" y2="36" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M32 36 l-7 -3 l3 9 Z" fill="#facc15" /><path d="M32 36 l7 -4 l-2 10 Z" fill="#4ade80" />
        <line x1="42" y1="70" x2="46" y2="42" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M46 42 l-7 -3 l3 9 Z" fill="#fb923c" /><path d="M46 42 l7 -4 l-2 10 Z" fill="#a78bfa" />
        <path d="M14 68 h38 l-5 52 q-14 8 -28 0 Z" fill="#92400e" />
        <path d="M14 68 h38 l-1.5 12 h-35 Z" fill="#b45309" />
        <path d="M20 96 h26" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      </g>
      <HunterCharacterSvg letter={letter} withBowArm />
      {phase === 'reloading' && (
        <g className="catch-reload" data-testid={tid('catch-reload-arrow')}>
          <g className="catch-reload-arrow">
            <line x1="30" y1="64" x2="30" y2="18" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
            <path d="M30 6 L23 20 L37 20 Z" fill="#ef4444" />
            <path d="M30 64 l-9 2 l4 -11 Z" fill="#38bdf8" /><path d="M30 64 l9 2 l-4 -11 Z" fill="#f472b6" />
          </g>
          <path className="catch-reload-arm" d="M88 94 Q52 66 34 52" fill="none"
            stroke={s.arm} strokeWidth="12" strokeLinecap="round" />
          <circle className="catch-reload-hand" cx="32" cy="50" r="8" fill={s.arm} />
        </g>
      )}
      <g className={`catch-bow${phase === 'flying' ? ' is-released' : ''}`}>
        <path d="M118 38 Q146 78 118 118" fill="none" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
        <path className="catch-bowstring" d="M118 38 L118 118" fill="none" stroke="#f8fafc" strokeWidth="2.5" />
        {phase === 'ready' && (
          <g className="catch-nocked-arrow" data-testid={tid('catch-nocked-arrow')}>
            <line x1="84" y1="78" x2="138" y2="78" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
            <path d="M138 68 L154 78 L138 88 Z" fill="#ef4444" />
            <path d="M84 78 l-11 -8 l3 8 l-3 8 Z" fill="#38bdf8" />
            <path d="M90 78 l-10 -7 l2 7 l-2 7 Z" fill="#f472b6" opacity="0.85" />
          </g>
        )}
        <circle data-testid={tid('catch-bow-center')} cx="118" cy="78" r="3" fill="#92400e" />
      </g>
    </svg>
  );
}

/** Character-only portrait (garden cards, selectors): no bow, no emoji. */
export function HunterPortraitSvg({ letter, className }: { letter: string; className?: string }) {
  return (
    <svg viewBox="0 0 128 160" className={className ?? 'hunter-portrait-svg'} aria-hidden="true">
      <HunterCharacterSvg letter={letter} />
    </svg>
  );
}
