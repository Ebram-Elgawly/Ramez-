import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnimalGame } from '../data/legacyActivities';
import { HunterSvg, type ArrowPhase } from './HunterCharacters';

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
    el.blur();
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
    const reloadMs = calm ? 200 : 450;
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
              <div className="catch-start-hunter" aria-hidden="true"><HunterSvg letter={game.letter} phase="ready" testIds={false} /></div>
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
          <HunterSvg letter={game.letter} phase={phase} />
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
