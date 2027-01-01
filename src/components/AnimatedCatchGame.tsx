import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnimalGame } from '../data/legacyActivities';

// Animated letter-catching game (original SVG art, no legacy assets).
// Scene modelled on the legacy adventure look Ramez filmed: sky, sun,
// drifting clouds, geometric green hills, hunter with bow on the left,
// round colourful birds with a white belly carrying the letter form,
// encouragement bubbles and a star counter. Birds really fly across.

interface FlyBird {
  id: number; form: string; correct: boolean; lane: number;
  duration: number; delay: number; color: string; belly: string; size: number;
}
interface Burst { id: number; x: number; y: number; ok: boolean }

const COLORS: [string, string][] = [
  ['#8b5cf6', '#ede9fe'], ['#f59e0b', '#fef3c7'], ['#14b8a6', '#ccfbf1'],
  ['#ec4899', '#fce7f3'], ['#3b82f6', '#dbeafe'], ['#ef4444', '#fee2e2'],
  ['#22c55e', '#dcfce7'], ['#f97316', '#ffedd5'],
];
const DISTRACTORS = ['ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ر', 'س', 'ش', 'ص', 'ع', 'ف', 'ق', 'ك', 'ل', 'م', 'ن'];
const PRAISE_AR = ['أَحْسَنْتَ! اِصْطَدْتَ طَائِرًا ⭐', 'رَائِع! هٰذَا شَكْلٌ صَحِيح! 🎉', 'بْرَافُو! أَصَبْتَ الطَّائِر! 💖', 'مُمْتَاز! وَاصِلِ الصَّيْد! 🌟'];
const PRAISE_DE = ['Gut gemacht! ⭐', 'Toll, richtige Form! 🎉', 'Bravo, getroffen! 💖', 'Super, weiter so! 🌟'];

let uid = 1;
let audioCtx: AudioContext | null = null;
function tone(freq: number, delay: number, dur: number, type: OscillatorType = 'sine', gain = 0.12) {
  try {
    audioCtx ??= new AudioContext();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator(); const g = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(audioCtx.destination); osc.start(t); osc.stop(t + dur);
  } catch { /* sound is optional */ }
}
const sfx = {
  shoot: () => tone(880, 0, 0.12, 'triangle', 0.06),
  hit: () => { tone(659, 0, 0.16); tone(880, 0.09, 0.2); tone(1318, 0.18, 0.28); },
  miss: () => tone(220, 0, 0.22, 'sine', 0.08),
  win: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.35)),
};
function makeBird(game: AnimalGame, forceCorrect?: boolean): FlyBird {
  const correct = forceCorrect ?? Math.random() < 0.55;
  const form = correct
    ? game.forms[Math.floor(Math.random() * game.forms.length)]!
    : DISTRACTORS.filter((d) => d !== game.letter)[Math.floor(Math.random() * (DISTRACTORS.length - 1))]!;
  const [color, belly] = COLORS[Math.floor(Math.random() * COLORS.length)]!;
  return {
    id: uid++, form, correct,
    lane: 8 + Math.random() * 42,
    duration: 9 + Math.random() * 7,
    delay: -Math.random() * 10,
    color, belly, size: 74 + Math.random() * 30,
  };
}
function flock(game: AnimalGame): FlyBird[] {
  return [makeBird(game, true), makeBird(game, true), makeBird(game, true),
    makeBird(game), makeBird(game), makeBird(game), makeBird(game)];
}

function BirdSvg({ bird }: { bird: FlyBird }) {
  return (
    <svg viewBox="0 0 100 100" className="catch-bird-svg" aria-hidden="true">
      <path className="catch-wing catch-wing--l" d="M28 52 Q4 40 8 22 Q26 30 34 44 Z" fill={bird.color} opacity="0.75" />
      <path className="catch-wing catch-wing--r" d="M72 52 Q96 40 92 22 Q74 30 66 44 Z" fill={bird.color} opacity="0.75" />
      <ellipse cx="50" cy="56" rx="30" ry="34" fill={bird.color} />
      <path d="M42 24 Q50 8 58 24 Q50 18 42 24Z" fill={bird.color} />
      <ellipse cx="50" cy="68" rx="19" ry="20" fill="#ffffff" />
      <circle cx="40" cy="44" r="4.5" fill="#1f2937" />
      <circle cx="60" cy="44" r="4.5" fill="#1f2937" />
      <circle cx="41.5" cy="42.5" r="1.5" fill="#fff" />
      <circle cx="61.5" cy="42.5" r="1.5" fill="#fff" />
      <path d="M45 52 L55 52 L50 59 Z" fill="#f59e0b" />
      <circle cx="31" cy="54" r="4" fill="#fda4af" opacity="0.8" />
      <circle cx="69" cy="54" r="4" fill="#fda4af" opacity="0.8" />
      <text x="50" y="79" textAnchor="middle" fontSize="27" fontWeight="900" fill="#174f70" fontFamily="inherit">{bird.form}</text>
    </svg>
  );
}

// The bow grip / nocked-arrow point in the hunter SVG (viewBox 170×160):
// where the hunter's hand, the bowstring and the drawn arrow all meet.
// The launched arrow must start exactly here — never at the hunter's head.
export const BOW_POINT = { x: 118 / 170, y: 78 / 160 };

export type ArrowPhase = 'ready' | 'flying' | 'reloading';

function HunterSvg({ letter, emoji, phase }: { letter: string; emoji: string; phase: ArrowPhase }) {
  const armColor = letter === 'ت' ? '#16a34a' : letter === 'ب' ? '#eab308' : letter === 'ث' ? '#ea580c' : '#0284c7';
  // Quiver (جعبة/كنانة) slung behind the hunter's back, spare arrows
  // sticking out of its top. Drawn first so the body overlaps it.
  const quiver = (
    <g className="catch-quiver" data-testid="catch-quiver" transform="translate(-8 -10) rotate(18 30 96) scale(1.18)">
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
  );
  // Reload: the drawing hand reaches over the shoulder to the quiver,
  // pulls a fresh arrow out and brings it to the bow. CSS keyframes run
  // the whole reach -> pull -> nock sequence.
  const reload = phase === 'reloading' ? (
    <g className="catch-reload" data-testid="catch-reload-arrow">
      <g className="catch-reload-arrow">
        <line x1="30" y1="64" x2="30" y2="18" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 6 L23 20 L37 20 Z" fill="#ef4444" />
        <path d="M30 64 l-9 2 l4 -11 Z" fill="#38bdf8" /><path d="M30 64 l9 2 l-4 -11 Z" fill="#f472b6" />
      </g>
      <path className="catch-reload-arm" d="M88 94 Q52 66 34 52" fill="none"
        stroke={armColor} strokeWidth="12" strokeLinecap="round" />
      <circle className="catch-reload-hand" cx="32" cy="50" r="8" fill={armColor} />
    </g>
  ) : null;
  const bow = (
    <g className={`catch-bow${phase === 'flying' ? ' is-released' : ''}`}>
      <path d="M118 38 Q146 78 118 118" fill="none" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
      <path className="catch-bowstring" d="M118 38 L118 118" fill="none" stroke="#f8fafc" strokeWidth="2.5" />
      {phase === 'ready' && (
        <g className="catch-nocked-arrow" data-testid="catch-nocked-arrow">
          <line x1="84" y1="78" x2="138" y2="78" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
          <path d="M138 68 L154 78 L138 88 Z" fill="#ef4444" />
          <path d="M84 78 l-11 -8 l3 8 l-3 8 Z" fill="#38bdf8" />
          <path d="M90 78 l-10 -7 l2 7 l-2 7 Z" fill="#f472b6" opacity="0.85" />
        </g>
      )}
      <circle data-testid="catch-bow-center" cx="118" cy="78" r="3" fill="#92400e" />
    </g>
  );
  if (letter === 'ت') return (
    <svg viewBox="0 0 170 160" className="catch-hunter-svg" aria-hidden="true">
      {quiver}
      <path d="M14 128 Q-6 104 16 92 Q30 116 44 124 Z" fill="#16a34a" />
      <ellipse cx="58" cy="104" rx="34" ry="42" fill="#22c55e" />
      <ellipse cx="66" cy="112" rx="20" ry="32" fill="#fef9c3" />
      <path d="M40 66 Q34 40 62 34 L116 40 Q132 44 128 56 Q124 68 104 68 L58 74 Q42 76 40 66Z" fill="#22c55e" />
      <path d="M58 68 L64 78 L70 68 L76 78 L82 68 L88 78 L94 68 L100 78 L106 68 L112 76 L118 66" fill="#fff" />
      <circle cx="58" cy="38" r="13" fill="#22c55e" /><circle cx="58" cy="38" r="8" fill="#fff" />
      <circle cx="60" cy="38" r="4" fill="#1f2937" /><circle cx="61.5" cy="36" r="1.6" fill="#fff" />
      <circle cx="112" cy="48" r="3" fill="#15803d" />
      <path d="M84 92 Q104 84 116 76" fill="none" stroke="#16a34a" strokeWidth="13" strokeLinecap="round" />
      <ellipse cx="42" cy="148" rx="16" ry="8" fill="#16a34a" /><ellipse cx="80" cy="148" rx="16" ry="8" fill="#16a34a" />
      {reload}
      {bow}
    </svg>
  );
  if (letter === 'ب') return (
    <svg viewBox="0 0 170 160" className="catch-hunter-svg" aria-hidden="true">
      {quiver}
      <ellipse cx="62" cy="106" rx="40" ry="40" fill="#facc15" />
      <ellipse cx="72" cy="114" rx="24" ry="28" fill="#fef9c3" />
      <circle cx="70" cy="56" r="30" fill="#fde047" />
      <ellipse cx="104" cy="62" rx="20" ry="11" fill="#f97316" />
      <circle cx="76" cy="50" r="5" fill="#1f2937" /><circle cx="78" cy="48" r="1.8" fill="#fff" />
      <circle cx="58" cy="64" r="6" fill="#fda4af" opacity="0.85" />
      <path d="M84 94 Q104 86 116 76" fill="none" stroke="#eab308" strokeWidth="13" strokeLinecap="round" />
      <path d="M44 146 h22 M74 146 h22" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      {reload}
      {bow}
    </svg>
  );
  if (letter === 'ث') return (
    <svg viewBox="0 0 170 160" className="catch-hunter-svg" aria-hidden="true">
      {quiver}
      <path d="M16 132 Q-8 96 22 82 Q40 112 52 126 Z" fill="#ea580c" />
      <path d="M16 132 Q4 116 12 104 Q26 120 34 130Z" fill="#fff7ed" />
      <ellipse cx="62" cy="106" rx="34" ry="40" fill="#f97316" />
      <ellipse cx="70" cy="114" rx="19" ry="30" fill="#fff7ed" />
      <path d="M36 44 L30 12 L56 30 Z" fill="#f97316" /><path d="M84 34 L96 8 L102 40 Z" fill="#f97316" />
      <path d="M40 40 L37 22 L50 32Z" fill="#7c2d12" /><path d="M88 32 L94 18 L97 36Z" fill="#7c2d12" />
      <circle cx="68" cy="58" r="32" fill="#fb923c" />
      <path d="M84 66 Q116 66 118 78 Q116 92 92 90 Q76 84 84 66Z" fill="#fff7ed" />
      <circle cx="114" cy="74" r="5" fill="#1f2937" />
      <circle cx="66" cy="52" r="5" fill="#1f2937" /><circle cx="68" cy="50" r="1.8" fill="#fff" />
      <path d="M86 94 Q104 86 116 76" fill="none" stroke="#ea580c" strokeWidth="13" strokeLinecap="round" />
      <ellipse cx="44" cy="148" rx="15" ry="8" fill="#c2410c" /><ellipse cx="82" cy="148" rx="15" ry="8" fill="#c2410c" />
      {reload}
      {bow}
    </svg>
  );
  return (
    <svg viewBox="0 0 170 160" className="catch-hunter-svg" aria-hidden="true">
      {quiver}
      <ellipse cx="62" cy="106" rx="38" ry="42" fill="#38bdf8" />
      <ellipse cx="70" cy="114" rx="22" ry="30" fill="#e0f2fe" />
      <text x="62" y="82" textAnchor="middle" fontSize="52">{emoji}</text>
      <path d="M86 94 Q104 86 116 76" fill="none" stroke="#0284c7" strokeWidth="13" strokeLinecap="round" />
      {reload}
      {bow}
    </svg>
  );
}

export function AnimatedCatchGame({ game, ar, onComplete }: {
  game: AnimalGame; ar: boolean; onComplete: () => void;
}) {
  const [birds, setBirds] = useState<FlyBird[]>(() => flock(game));
  const [caught, setCaught] = useState(0);
  const [msg, setMsg] = useState('');
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);
  const [calm, setCalm] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [arrow, setArrow] = useState<{ sx: number; sy: number; dx: number; dy: number; angle: number; key: number } | null>(null);
  const [phase, setPhase] = useState<ArrowPhase>('ready');
  const phaseRef = useRef<ArrowPhase>('ready');
  const timersRef = useRef<number[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [shakeId, setShakeId] = useState<number | null>(null);
  const [speed, setSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const [sound, setSound] = useState(true);
  const [combo, setCombo] = useState(0);
  const [hitFlash, setHitFlash] = useState(0);
  const speedFactor = speed === 'slow' ? 1.5 : speed === 'fast' ? 0.62 : 1;
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const hunterRef = useRef<HTMLDivElement | null>(null);
  const done = caught >= 10;

  const setPhaseBoth = (next: ArrowPhase) => { phaseRef.current = next; setPhase(next); };
  const reset = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t)); timersRef.current = [];
    phaseRef.current = 'ready'; setPhase('ready');
    setBirds(flock(game)); setCaught(0); setMsg(''); setArrow(null); setBursts([]); setCombo(0); setStarted(false);
  }, [game]);
  useEffect(() => () => { timersRef.current.forEach((t) => window.clearTimeout(t)); }, []);
  useEffect(() => { reset(); }, [reset]);

  const shoot = (bird: FlyBird, el: HTMLButtonElement) => {
    if (done || paused || !started || phaseRef.current !== 'ready') return;
    const scene = sceneRef.current?.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const x = scene ? ((rect.left + rect.width / 2 - scene.left) / scene.width) * 100 : 60;
    const y = scene ? ((rect.top + rect.height / 2 - scene.top) / scene.height) * 100 : 30;
    // Arrow origin = the bow grip in the hunter's hand, measured live from
    // the bow-center marker itself (accounts for the hunter's bobbing
    // transform and every scene size/breakpoint).
    const bow = sceneRef.current
      ?.querySelector('[data-testid="catch-bow-center"]')?.getBoundingClientRect();
    const hunter = hunterRef.current?.getBoundingClientRect();
    const sx = scene && bow
      ? ((bow.left + bow.width / 2 - scene.left) / scene.width) * 100
      : scene && hunter
        ? ((hunter.left + hunter.width * BOW_POINT.x - scene.left) / scene.width) * 100 : 18;
    const sy = scene && bow
      ? ((bow.top + bow.height / 2 - scene.top) / scene.height) * 100
      : scene && hunter
        ? ((hunter.top + hunter.height * BOW_POINT.y - scene.top) / scene.height) * 100 : 76;
    if (sound) sfx.shoot();
    // The very arrow nocked on the bow leaves it: the nocked arrow hides,
    // this full arrow (head, shaft, fletching) flies from the bow grip
    // toward the bird with a gentle arc, then the hunter reloads from the
    // quiver behind his back before the next shot is possible.
    const dx = scene ? ((x - sx) / 100) * scene.width : 300;
    const dy = scene ? ((y - sy) / 100) * scene.height : -160;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    setPhaseBoth('flying');
    setArrow({ sx, sy, dx, dy, angle, key: Date.now() });
    const flightMs = calm ? 320 : 480;
    const reloadMs = calm ? 220 : 1050;
    timersRef.current.push(window.setTimeout(() => {
      setArrow(null);
      setPhaseBoth('reloading');
      timersRef.current.push(window.setTimeout(() => setPhaseBoth('ready'), reloadMs));
    }, flightMs));
    if (bird.correct) {
      if (sound) sfx.hit();
      setCombo((c) => c + 1); setHitFlash(Date.now());
      if (!calm) void import('gsap').then(({ gsap }) => {
        // GSAP timeline: hunter celebration hop + bubble pop (lazy chunk,
        // only loaded inside the game, never on the home page).
        gsap.timeline()
          .to(hunterRef.current, { y: -16, rotation: -3, duration: 0.16, ease: 'power2.out' })
          .to(hunterRef.current, { y: 0, rotation: 0, duration: 0.34, ease: 'bounce.out' });
        gsap.fromTo('.catch-bubble', { scale: 0.86 }, { scale: 1, duration: 0.4, ease: 'back.out(2.2)' });
      }).catch(() => undefined);
      const next = caught + 1;
      setCaught(next);
      setMsg(next >= 10
        ? (ar ? '🎉 رَائِع! اِصْطَدْتَ الطُّيُورَ الْعَشَرَةَ كُلَّهَا! · Alle zehn gefangen!' : '🎉 Alle zehn Vögel gefangen! · اِصْطَدْتَ الْعَشَرَةَ كُلَّهَا!')
        : `${PRAISE_AR[next % PRAISE_AR.length]} · ${PRAISE_DE[next % PRAISE_DE.length]}`);
      const burst: Burst = { id: uid++, x, y, ok: true };
      setBursts((b) => [...b, burst]);
      window.setTimeout(() => setBursts((b) => b.filter((z) => z.id !== burst.id)), 1100);
      setBirds((bs) => {
        const rest = bs.filter((b) => b.id !== bird.id);
        const correctLeft = rest.filter((b) => b.correct).length;
        return [...rest, makeBird(game, next < 10 && correctLeft < 3 ? true : undefined)];
      });
      if (next >= 10) {
        if (sound) sfx.win();
        if (!calm) void import('canvas-confetti').then((m) => {
          const fire = m.default;
          fire({ particleCount: 130, spread: 85, origin: { y: 0.65 }, colors: ['#f59e0b', '#22c55e', '#38bdf8', '#ec4899'] });
          window.setTimeout(() => fire({ particleCount: 70, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } }), 250);
          window.setTimeout(() => fire({ particleCount: 70, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } }), 450);
        }).catch(() => undefined);
        onComplete();
      }
    } else {
      if (sound) sfx.miss();
      setCombo(0);
      setShakeId(bird.id);
      window.setTimeout(() => setShakeId(null), 600);
      setMsg(ar
        ? `لَيْسَ هٰذَا! اِبْحَثْ عَنْ حَرْفِ ${game.letterNameAr} · Das ist er nicht! Suche ${game.letterNameDe}.`
        : `Dieser Vogel trägt einen anderen Buchstaben. Suche ${game.letterNameDe}. · دَوِّرْ عَلَى ${game.letterNameAr}`);
    }
  };

  return (
    <div>
      <div className="catch-toolbar">
        <p className="catch-score" data-testid="catch-score" aria-live="polite">
          {'⭐'.repeat(Math.min(caught, 10))}{'☆'.repeat(Math.max(0, 10 - caught))} <strong>{caught} / 10</strong>
        </p>
        <div className="catch-tools">
          <span className="catch-speed" role="group" aria-label={ar ? 'سرعة الطيور' : 'Vogelgeschwindigkeit'}>
            {([['slow', ar ? '🐢 بَطِيء' : '🐢 Langsam'], ['normal', ar ? '🐦 عَادِي' : '🐦 Normal'], ['fast', ar ? '🚀 سَرِيع' : '🚀 Schnell']] as const).map(([v, label]) => (
              <button key={v} type="button" data-testid={`catch-speed-${v}`} aria-pressed={speed === v}
                onClick={() => setSpeed(v)}>{label}</button>
            ))}
          </span>
          <button type="button" className="button button--quiet" data-testid="catch-sound"
            aria-pressed={sound} onClick={() => setSound(!sound)}>
            {sound ? '🔊 الصَّوْتُ' : '🔇 كَتْمٌ'}
          </button>
          <button type="button" className="button button--quiet" data-testid="catch-pause"
            aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? '▶ اِسْتَأْنِف · Weiter' : '⏸ أَوْقِفِ الْحَرَكَةَ · Pause'}
          </button>
          <button type="button" className="button button--quiet" aria-pressed={calm}
            onClick={() => setCalm(!calm)}>
            {calm ? '🦅 الْحَرَكَةُ الْكَامِلَةُ · Volle Bewegung' : '🕊 وَضْعٌ هَادِئٌ · Ruhiger Modus'}
          </button>
        </div>
      </div>
      <p className="catch-combo" aria-live="polite">{combo >= 2 ? `🔥 ${ar ? 'سِلْسِلَةُ إِصَابَاتٍ' : 'Treffer-Serie'} ×${combo}` : ''}</p>
      <div ref={sceneRef} dir="ltr" data-testid="catch-scene"
        className={`catch-scene${paused || !started ? ' is-paused' : ''}${calm ? ' is-calm' : ''}${hitFlash && Date.now() - hitFlash < 400 ? ' is-hit' : ''}`}
        role="group" aria-label={ar ? `مشهد صيد ${game.animalAr}: طيور تطير تحمل أشكال الحروف` : `Fang-Szene: fliegende Vögel mit Buchstabenformen`}>
        <div className="catch-sun" aria-hidden="true" />
        <div className="catch-cloud catch-cloud--1" aria-hidden="true" />
        <div className="catch-cloud catch-cloud--2" aria-hidden="true" />
        <div className="catch-cloud catch-cloud--3" aria-hidden="true" />
        <svg className="catch-hills" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="0,30 0,14 34,2 62,16 100,8 100,30" fill="#4ade80" />
          <polygon points="0,30 0,22 40,12 78,22 100,18 100,30" fill="#86efac" />
        </svg>
        <div className="catch-ground" aria-hidden="true" />
        <div className="catch-bubble" aria-live="polite">
          {msg || (ar
            ? `اِصْطَدِ الطُّيُورَ الَّتِي تَحْمِلُ أَشْكَالَ حَرْفِ ${game.letterNameAr}! · Fange die Vögel mit ${game.letterNameDe}!`
            : `Fange die Vögel mit den Formen von ${game.letterNameDe}! · اِصْطَدْ أَشْكَالَ ${game.letterNameAr}!`)}
        </div>
        <div className="catch-hud" aria-hidden="true">
          <span lang="ar" dir="rtl">اِصْطَدْ حَرْفَ {game.letterNameAr}</span> · {caught} / 10
          <span className="catch-dots">{Array.from({ length: 10 }, (_, i) =>
            <span key={i} data-on={i < caught} />)}</span>
        </div>
        {!started && (
          <div className="catch-start-overlay">
            <div className="catch-start-card" role="dialog" aria-label={ar ? 'بداية المغامرة' : 'Start des Abenteuers'}>
              <div className="catch-start-emoji" aria-hidden="true">{game.emoji}</div>
              <h3 lang="ar" dir="rtl">{game.animalAr} وَصَيْدُ الْحُرُوف</h3>
              <p lang="ar" dir="rtl">سَاعِدْ {game.animalAr} فِي اصْطِيَادِ ١٠ طُيُورٍ تَحْمِلُ أَشْكَالَ حَرْفِ {game.letterNameAr} الْمُخْتَلِفَةَ!</p>
              <p lang="de" dir="ltr">Hilf {game.animalDe}, 10 Vögel mit den Formen von {game.letterNameDe} zu fangen!</p>
              <button type="button" className="catch-start-button" data-testid="catch-start"
                onClick={() => setStarted(true)}>
                {ar ? 'اِبْدَأِ الْمُغَامَرَةَ' : 'Abenteuer starten · اِبْدَأِ الْمُغَامَرَةَ'}
              </button>
            </div>
          </div>
        )}
        <div ref={hunterRef} className="catch-hunter" aria-hidden="true">
          <HunterSvg letter={game.letter} emoji={game.emoji} phase={phase} />
        </div>
        {arrow && (
          <span key={arrow.key} data-testid="catch-arrow" className="catch-flying-arrow" aria-hidden="true"
            data-sx={arrow.sx.toFixed(2)} data-sy={arrow.sy.toFixed(2)}
            style={{ left: `${arrow.sx}%`, top: `${arrow.sy}%`,
              ['--dx' as string]: `${arrow.dx}px`, ['--dy' as string]: `${arrow.dy}px`,
              ['--angle' as string]: `${arrow.angle}deg` }}>
            <svg viewBox="0 0 90 24" className="catch-flying-arrow-svg">
              <path d="M8 12 l-8 -8 l3 8 l-3 8 Z" fill="#38bdf8" />
              <path d="M16 12 l-8 -7 l2 7 l-2 7 Z" fill="#f472b6" opacity="0.9" />
              <line x1="6" y1="12" x2="72" y2="12" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
              <path d="M72 3 L90 12 L72 21 Z" fill="#ef4444" />
            </svg>
          </span>
        )}
        {birds.map((bird, i) => (
          <button key={bird.id} type="button" data-testid="catch-bird" data-correct={bird.correct}
            className={`catch-bird${shakeId === bird.id ? ' is-shaking' : ''}`}
            style={calm
              ? { left: `${24 + (i % 4) * 19}%`, top: `${24 + Math.floor(i / 4) * 30}%`, width: bird.size }
              : { top: `${bird.lane}%`, width: bird.size, animationDuration: `${bird.duration * speedFactor}s`, animationDelay: `${bird.delay}s` }}
            disabled={paused || !started}
            aria-label={`${ar ? 'طائر يحمل' : 'Vogel mit'} ${bird.form}`}
            onClick={(e) => shoot(bird, e.currentTarget)}>
            <BirdSvg bird={bird} />
          </button>
        ))}
        {bursts.map((burst) => (
          <span key={burst.id} aria-hidden="true">
            <span className="catch-burst" style={{ left: `${burst.x}%`, top: `${burst.y}%` }}>⭐💖✨</span>
            {['⭐', '💖', '✨', '🌟', '💛', '🎈', '⭐', '✨'].map((glyph, pi) => (
              <span key={pi} className="catch-particle"
                style={{ left: `${burst.x}%`, top: `${burst.y}%`,
                  ['--dx' as string]: `${Math.cos((pi / 8) * Math.PI * 2) * 90}px`,
                  ['--dy' as string]: `${Math.sin((pi / 8) * Math.PI * 2) * 70 - 30}px` }}>{glyph}</span>
            ))}
          </span>
        ))}
        {done && (
          <div className="catch-celebration">
            <p aria-hidden="true">🎉⭐🎈⭐🎉</p>
            <p><strong>{ar ? 'أَنْتَ بَطَلُ الْحُرُوف!' : 'Du bist ein Buchstaben-Held!'} · {ar ? 'Du bist ein Buchstaben-Held!' : 'أَنْتَ بَطَلُ الْحُرُوف!'}</strong></p>
            <button type="button" className="button button--primary" onClick={reset}>
              {ar ? 'الْعَبْ مَرَّةً أُخْرَى · Noch einmal spielen' : 'Noch einmal spielen · الْعَبْ مَرَّةً أُخْرَى'}
            </button>
          </div>
        )}
      </div>
      <p className="hint">{ar
        ? 'اضغط الطائر الذي يحمل شكل الحرف الصحيح. بلوحة المفاتيح: تنقّل بـ Tab ثم Enter، وتتوقف الطيور أثناء التركيز.'
        : 'Tippe den Vogel mit der richtigen Form. Mit Tastatur: Tab + Enter; die Vögel pausieren bei Fokus.'}</p>
    </div>
  );
}
