import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { letters } from '../data/letters';
import {
  animalGames, buildWordLevels, buildWords, countryItems, guesserWords, heroLetters,
  wordSearchGrid, wordSearchRounds, wordsFromLetters,
} from '../data/legacyActivities';
import { ActivityShell, useProgress } from '../learning/engine';
import { AnimatedCatchGame } from '../components/AnimatedCatchGame';
import { HunterPortraitSvg } from '../components/HunterCharacters';
import type { Heroes3DHandle, ShotResult } from '../components/Heroes3D';
import { playGoalCheer, playWrongBuzz, unlockHeroesAudio } from '../components/heroesSounds';

// Three.js loads only when the heroes game opens.
const Heroes3D = lazy(() => import('../components/Heroes3D').then((m) => ({ default: m.Heroes3D })));

// Legacy parity batch 2: the remaining «حروفي» activities as one discoverable
// page, linked from Words/Games/Adults. Arabic first with visible German
// support. Original banks/grids are used; archive animal/flag imagery and
// external videos stay out until rights are documented (emoji/text safe
// alternatives instead). Names on the wheel are session-only, never stored.

// Deterministic shuffle that never leaves the answer already in order.
function shuffled<T extends { c: string }>(items: T[], seed: number): T[] {
  const out = [...items];
  let s = seed * 2654435761 % 4294967296;
  const rand = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j]!, out[i]!]; }
  if (out.length > 1 && out.every((x, i) => x.c === items[i]!.c)) out.push(out.shift()!);
  return out;
}

const PEN_COLORS = [
  { id: 'black', ar: 'أسود', de: 'Schwarz', value: '#1f2937' },
  { id: 'blue', ar: 'أزرق', de: 'Blau', value: '#174f70' },
  { id: 'red', ar: 'أحمر', de: 'Rot', value: '#dc2626' },
  { id: 'green', ar: 'أخضر', de: 'Grün', value: '#16a34a' },
] as const;

function FingerCanvas({ label, guide, ar = true, onStrokeChange }: {
  label: string; guide: string; ar?: boolean; onStrokeChange?: (count: number) => void;
}) {
  const [strokes, setStrokes] = useState<{ points: string; color: string }[]>([]);
  const [pen, setPen] = useState<string>('#174f70');
  const [erasing, setErasing] = useState(false);
  const drawing = useRef<string | null>(null);
  const ref = useRef<SVGSVGElement | null>(null);
  const point = (e: React.PointerEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    return `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)},${(((e.clientY - rect.top) / rect.height) * 62).toFixed(1)}`;
  };
  const update = (next: { points: string; color: string }[]) => {
    setStrokes(next); onStrokeChange?.(next.length);
  };
  return <div>
    <div className="finger-tools" role="group" aria-label={ar ? 'لون القلم' : 'Stiftfarbe'}>
      <span>{ar ? 'لون القلم:' : 'Stiftfarbe:'}</span>
      {PEN_COLORS.map((c) => (
        <button key={c.id} type="button" aria-pressed={!erasing && pen === c.value}
          onClick={() => { setPen(c.value); setErasing(false); }}>
          <span className="finger-swatch" style={{ background: c.value }} aria-hidden="true" />
          {ar ? c.ar : c.de}
        </button>
      ))}
      <button type="button" aria-pressed={erasing} onClick={() => setErasing(!erasing)}>
        🧽 {ar ? 'ممحاة' : 'Radiergummi'}
      </button>
      <button type="button" onClick={() => update([])}>{ar ? 'امسح · Löschen' : 'Löschen · امسح'}</button>
    </div>
    <svg ref={ref} className="writing-canvas legacy-canvas" viewBox="0 0 100 62" role="img" aria-label={label}
      onPointerDown={(e) => {
        (e.target as Element).setPointerCapture?.(e.pointerId);
        drawing.current = point(e);
        update([...strokes, { points: drawing.current, color: erasing ? '#ffffff' : pen }]);
      }}
      onPointerMove={(e) => {
        if (!drawing.current) return;
        drawing.current = `${drawing.current} ${point(e)}`;
        const next = [...strokes.slice(0, -1), { points: drawing.current, color: erasing ? '#ffffff' : pen }];
        setStrokes(next); onStrokeChange?.(next.length);
      }}
      onPointerUp={() => { drawing.current = null; }} onPointerLeave={() => { drawing.current = null; }}>
      <line x1="2" y1="46" x2="98" y2="46" className="writing-baseline" />
      <text x="50" y="44" textAnchor="middle" className="writing-guide" opacity="0.25">{guide}</text>
      {strokes.map((stroke, i) => <polyline key={i} points={stroke.points} fill="none" stroke={stroke.color}
        strokeWidth={stroke.color === '#ffffff' ? 4 : 1.6} strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
  </div>;
}

// Original simplified SVG flags (factual colour layouts drawn by us —
// no archive flag images, which await rights documentation).
function FlagSvg({ countryAr }: { countryAr: string }) {
  const stripes = (colors: string[]) => colors.map((c, i) =>
    <rect key={i} x="0" y={i * (60 / colors.length)} width="90" height={60 / colors.length + 0.5} fill={c} />);
  const star = (cx: number, cy: number, r: number, fill: string) =>
    <text x={cx} y={cy + r * 0.75} textAnchor="middle" fontSize={r * 2} fill={fill}>★</text>;
  let body: React.ReactNode;
  switch (countryAr) {
    case 'مصر': body = <>{stripes(['#ce1126', '#ffffff', '#000000'])}<circle cx="45" cy="30" r="5" fill="#c09300" /></>; break;
    case 'السعودية': body = <><rect width="90" height="60" fill="#165d31" /><rect x="18" y="24" width="54" height="4" rx="2" fill="#fff" /><rect x="24" y="38" width="42" height="3" rx="1.5" fill="#fff" /></>; break;
    case 'الأردن': body = <>{stripes(['#000', '#fff', '#007a3d'])}<polygon points="0,0 34,30 0,60" fill="#ce1126" />{star(13, 30, 5, '#fff')}</>; break;
    case 'لبنان': body = <>{stripes(['#ed1c24', '#fff', '#fff', '#ed1c24'])}<polygon points="45,18 56,40 34,40" fill="#00a651" /><rect x="43" y="40" width="4" height="6" fill="#7c4a21" /></>; break;
    case 'سوريا': body = <>{stripes(['#ce1126', '#fff', '#000'])}<circle cx="45" cy="30" r="5" fill="#c09300" /></>; break;
    case 'العراق': body = <>{stripes(['#ce1126', '#fff', '#000'])}<rect x="34" y="27" width="22" height="5" rx="2" fill="#007a3d" /></>; break;
    case 'المغرب': body = <><rect width="90" height="60" fill="#c1272d" />{star(45, 30, 9, 'none')}<text x="45" y="37" textAnchor="middle" fontSize="18" fill="none" stroke="#006233" strokeWidth="1.6">★</text></>; break;
    case 'الجزائر': body = <><rect width="45" height="60" fill="#006233" /><rect x="45" width="45" height="60" fill="#fff" /><circle cx="45" cy="30" r="11" fill="none" stroke="#d21034" strokeWidth="4" />{star(47, 30, 6, '#d21034')}</>; break;
    case 'تونس': body = <><rect width="90" height="60" fill="#e70013" /><circle cx="45" cy="30" r="14" fill="#fff" /><circle cx="45" cy="30" r="9" fill="none" stroke="#e70013" strokeWidth="3.5" />{star(47, 30, 5, '#e70013')}</>; break;
    case 'فلسطين': body = <>{stripes(['#000', '#fff', '#007a3d'])}<polygon points="0,0 34,30 0,60" fill="#ce1126" /></>; break;
    case 'اليمن': body = <>{stripes(['#ce1126', '#fff', '#000'])}</>; break;
    case 'عمان': body = <>{stripes(['#fff', '#ef3340', '#009639'])}<rect width="24" height="60" fill="#ef3340" /></>; break;
    case 'قطر': body = <><rect width="90" height="60" fill="#8a1538" /><polygon points="0,0 30,0 22,10 30,20 22,30 30,40 22,50 30,60 0,60" fill="#fff" /></>; break;
    case 'الكويت': body = <>{stripes(['#007a3d', '#fff', '#ce1126'])}<polygon points="0,0 26,20 26,40 0,60" fill="#000" /></>; break;
    case 'البحرين': body = <><rect width="90" height="60" fill="#ce1126" /><polygon points="0,0 32,0 24,12 32,24 24,36 32,48 24,60 0,60" fill="#fff" /></>; break;
    case 'السودان': body = <>{stripes(['#d21034', '#fff', '#000'])}<polygon points="0,0 34,30 0,60" fill="#007229" /></>; break;
    case 'ليبيا': body = <><rect width="90" height="15" fill="#e70013" /><rect y="15" width="90" height="30" fill="#000" /><rect y="45" width="90" height="15" fill="#239e46" /><circle cx="45" cy="30" r="8" fill="none" stroke="#fff" strokeWidth="3" />{star(49, 30, 4.5, '#fff')}</>; break;
    case 'موريتانيا': body = <><rect width="90" height="60" fill="#006233" /><rect width="90" height="9" fill="#d21034" /><rect y="51" width="90" height="9" fill="#d21034" /><circle cx="45" cy="32" r="9" fill="none" stroke="#ffd700" strokeWidth="3.5" />{star(45, 22, 4.5, '#ffd700')}</>; break;
    case 'الإمارات': body = <>{stripes(['#00732f', '#fff', '#000'])}<rect width="26" height="60" fill="#ff0000" /></>; break;
    case 'جيبوتي': body = <><rect width="90" height="30" fill="#6ab2e7" /><rect y="30" width="90" height="30" fill="#12ad2b" /><polygon points="0,0 38,30 0,60" fill="#fff" />{star(13, 30, 5, '#d21034')}</>; break;
    case 'الصومال': body = <><rect width="90" height="60" fill="#4189de" />{star(45, 30, 10, '#fff')}</>; break;
    case 'جزر القمر': body = <>{stripes(['#ffc61e', '#fff', '#ce1126', '#3a75c4'])}<polygon points="0,0 36,30 0,60" fill="#3d8e33" /><circle cx="13" cy="30" r="6" fill="none" stroke="#fff" strokeWidth="2.5" /></>; break;
    case 'كوردستان': body = <>{stripes(['#ed2024', '#fff', '#278e43'])}<circle cx="45" cy="30" r="8" fill="#fecb00" />{Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return <line key={i} x1={45 + Math.cos(a) * 9} y1={30 + Math.sin(a) * 9}
        x2={45 + Math.cos(a) * 13} y2={30 + Math.sin(a) * 13} stroke="#fecb00" strokeWidth="2" />;
    })}</>; break;
    default: body = <rect width="90" height="60" fill="#e2e8f0" />;
  }
  return <svg className="flag-svg" viewBox="0 0 90 60" role="img"
    aria-label={`علم ${countryAr}`}>{body}</svg>;
}

export function LegacyActivitiesPage({ only, embedded = false, animalLetter, lockAnimal = false }: {
  only?: string; embedded?: boolean; animalLetter?: string | undefined; lockAnimal?: boolean | undefined;
} = {}) {
  const show = (id: string) => !only || only === id;
  const { locale, reducedMotion } = useApp();
  const [searchParams] = useSearchParams();
  const ar = locale === 'ar';
  const { progress, record } = useProgress();
  const dual = (a: string, d: string) => ar ? `${a} · ${d}` : `${d} · ${a}`;
  const done = progress.completed.filter((c) => c.startsWith('legacy-')).length;

  // Word search
  const [searchRound, setSearchRound] = useState(0);
  const round = wordSearchRounds[searchRound]!;
  const grid = useMemo(() => wordSearchGrid(round), [round]);
  const [searchTarget, setSearchTarget] = useState(0);
  const [searchSeq, setSearchSeq] = useState<string[]>([]);
  const [searchPath, setSearchPath] = useState<{ r: number; c: number }[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [searchWrite, setSearchWrite] = useState('');
  const [searchMsg, setSearchMsg] = useState('');
  const [searchWritten, setSearchWritten] = useState<string[]>([]);
  const [searchStrokes, setSearchStrokes] = useState(0);

  // Words from my letters
  const [learned, setLearned] = useState<string[]>(['ا', 'ب', 'ت', 'ث', 'ج', 'ح']);
  const fromLetters = useMemo(() => wordsFromLetters(learned), [learned]);

  // Build a word (30)
  const [buildLevel, setBuildLevel] = useState<'easy'|'medium'|'hard'>('easy');
  const [buildIndex, setBuildIndex] = useState(0);
  const buildWord = buildWordLevels[buildLevel][buildIndex]!;
  const buildPlain = buildWord.ar.replace(/[\u064B-\u0652]/g, '');
  const [buildSeq, setBuildSeq] = useState<string[]>([]);
  const [buildMsg, setBuildMsg] = useState('');
  const separated = useMemo(() => shuffled(buildWord.parts.map((c, i) => ({ c, key: `${i}-${c}` })), buildIndex + buildLevel.length),
  [buildWord, buildIndex, buildLevel]);

  // Guesser
  const [guessIndex, setGuessIndex] = useState(0);
  const guessWord = guesserWords[guessIndex % guesserWords.length]!;
  const guessPlain = guessWord.ar.replace(/[\u064B-\u0652]/g, '');
  const [guessed, setGuessed] = useState<string[]>([]);
  const wrongGuesses = guessed.filter((c) => ![...guessPlain].includes(c)).length;
  const hearts = Math.max(0, 6 - wrongGuesses);
  const guessSolved = [...guessPlain].every((c) => guessed.includes(c));
  const [guessWrite, setGuessWrite] = useState('');
  const [guessMsg, setGuessMsg] = useState('');
  const [guessWritten, setGuessWritten] = useState(false);

  // Animal catch
  const [animalIndex, setAnimalIndex] = useState(() => {
    const i = animalGames.findIndex((g) => g.letter === (animalLetter ?? searchParams.get('letter')));
    return i >= 0 ? i : 1;
  });
  const animal = animalGames[animalIndex]!;
  const [catchSeed, setCatchSeed] = useState(0);

  // Letter heroes
  const [heroLetterId, setHeroLetterId] = useState(2);
  const heroLetter = letters.find((l) => l.id === heroLetterId)!;
  const [shot, setShot] = useState(0);
  const [goals, setGoals] = useState(0);
  const [heroMsg, setHeroMsg] = useState('');
  const [hitGoal, setHitGoal] = useState<string | null>(null);
  const [heroLocked, setHeroLocked] = useState(false);
  const [heroPhase, setHeroPhase] = useState<'choose' | 'confirm' | 'play'>('choose');
  const heroes3dRef = useRef<Heroes3DHandle | null>(null);
  const [heroReady, setHeroReady] = useState(false);
  const [heroSound, setHeroSound] = useState(true);
  const [heroAudioReady, setHeroAudioReady] = useState(false);
  const unlockHeroAudio = () => { void unlockHeroesAudio().then(setHeroAudioReady); };
  const [heroSoundCue, setHeroSoundCue] = useState<{ kind: 'cheer' | 'wrong'; count: number } | null>(null);
  const heroTargetForm = heroLetter.forms[shot % 4]!;
  const heroJerseyWord = heroLetters.find((h) => h.letter === heroLetter.glyph)?.heroName ?? heroLetter.exampleAr;
  const heroGoals = useMemo(() => {
    const others = letters.filter((l) => l.id !== heroLetter.id).slice(shot % 20, (shot % 20) + 2);
    return [heroTargetForm, ...others.map((l) => l.forms[shot % 4]!)]
      .map((form, i) => ({ form, key: `${i}-${form}`, correct: i === 0 }))
      .sort((a, b) => ((a.key.charCodeAt(0) * 5 + shot) % 7) - ((b.key.charCodeAt(0) * 5 + shot) % 7));
  }, [heroLetter, heroTargetForm, shot]);

  const handleHeroShot = (result: ShotResult) => {
    if (heroLocked || shot >= 10) return;
    setHeroLocked(true);
    // Crowd sound exactly once per resolved shot: applause for the correct
    // goal, a gentle wrong buzz for a wrong goal or a miss.
    if (heroSound) {
      if (result === 'correct') playGoalCheer(reducedMotion);
      else playWrongBuzz(reducedMotion);
      setHeroSoundCue((cue) => ({ kind: result === 'correct' ? 'cheer' : 'wrong', count: (cue?.count ?? 0) + 1 }));
    }
    const nextShot = shot + 1;
    const nextGoals = goals + (result === 'correct' ? 1 : 0);
    if (result === 'correct') {
      setGoals(nextGoals);
      setHeroMsg(ar ? 'هَدَفٌ رَائِعٌ! أَصَبْتَ شَكْلَ الْحَرْفِ ⚽⭐' : 'Tolles Tor! Richtige Form ⚽⭐');
      if (!reducedMotion) void import('canvas-confetti').then((m) =>
        m.default({ particleCount: 70, spread: 75, origin: { y: 0.55 } })).catch(() => undefined);
    } else if (result === 'wrong') {
      setHeroMsg(ar ? `لَيْسَ هٰذَا الْمَرْمَى! اِبْحَثْ عَنْ شَكْلِ حَرْفِ ${heroLetter.nameAr}` : `Nicht dieses Tor! Suche die Form von ${heroLetter.nameDe}.`);
    } else {
      setHeroMsg(ar ? 'أَخْطَأَتِ الْكُرَةُ الْمَرْمَى! حَاوِلْ بِقُوَّةٍ وَاتِّجَاهٍ مُخْتَلِفَيْنِ' : 'Vorbei! Versuche andere Kraft und Richtung.');
    }
    if (nextShot === 10) record(`legacy-heroes-${heroLetter.glyph}`, nextGoals >= 7);
    window.setTimeout(() => { setShot(nextShot); setHitGoal(null); setHeroLocked(false); }, reducedMotion ? 700 : 1700);
  };

  // Name wheel (session only)
  const [namesText, setNamesText] = useState('');
  const [remaining, setRemaining] = useState<string[]>([]);
  const [chosen, setChosen] = useState<string[]>([]);
  const [wheelPick, setWheelPick] = useState('');
  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wheelMsg, setWheelMsg] = useState('');
  const [reviewedName, setReviewedName] = useState('');

  // Countries safe alternative
  const [countryIndex, setCountryIndex] = useState(0);
  const country = countryItems[countryIndex % countryItems.length]!;
  const [countrySeq, setCountrySeq] = useState<string[]>([]);
  const [countryMsg, setCountryMsg] = useState('');
  const [countryInfo, setCountryInfo] = useState(false);
  const [countrySolved, setCountrySolved] = useState(false);
  const countryLetters = useMemo(() => shuffled([...country.ar.replace(/\s/g, '')].map((c, i) => ({ c, key: `${i}-${c}` })), countryIndex + 7),
  [country, countryIndex]);

  // Picture and letter
  const [pictureIndex, setPictureIndex] = useState(0);
  const pictureWord = buildWords[pictureIndex % buildWords.length]!;
  const [pictureMsg, setPictureMsg] = useState('');
  const [pictureSolved, setPictureSolved] = useState(false);
  const [pictureListened, setPictureListened] = useState<string | null>(null);
  const [pictureWrong, setPictureWrong] = useState<string | null>(null);
  const [pictureScore, setPictureScore] = useState(0);
  const pictureOptions = useMemo(() => {
    const first = [...pictureWord.ar.replace(/[\u064B-\u0652]/g, '')][0]!;
    const others = letters.filter((l) => l.glyph !== first).slice(pictureIndex % 20, (pictureIndex % 20) + 3).map((l) => l.glyph);
    return [first, ...others].sort();
  }, [pictureWord, pictureIndex]);

  return <article className="letters-page">
    {!embedded && <>
    <Link className="back-link" to="/#worlds">{ar ? '→ عودة إلى خريطة العوالم' : '← Zurück zur Weltenkarte'}</Link>
    <header className="letters-hero">
      <div>
        <p className="eyebrow">{dual('أَنْشِطَةُ حُرُوفِي', 'Unsere Lernbereiche')}</p>
        <h1>{dual('ألعاب وأنشطة حروفي', 'Spiele und Aktivitäten')}</h1>
        <p>{ar
          ? 'بحث الكلمات، كلمات من حروفي، تكوين الكلمة، مخمّن الكلمات، صيد الحروف مع الحيوانات، أبطال الحروف، عجلة الأسماء، ولعبة الصورة والحرف. العربية أولًا والألمانية تساعدك.'
          : 'Wörtersuche, Wörter aus meinen Buchstaben, Wort bilden, Wort-Rätsel, Buchstaben fangen, Buchstaben-Helden, Namensrad und Bild-Buchstaben-Spiel. Arabisch zuerst, Deutsch hilft dir.'}</p>
        <p className="honest-note">{ar
          ? 'جولات بحث الكلمات وبنوك تكوين الكلمة والتخمين وقاموس حروفي من بيانات الموقع القديم الأصلية. صور الحيوانات والأعلام الأصلية لم تُستورد قبل توثيق الترخيص، فنستخدم بدائل آمنة.'
          : 'Wörtersuche, Wortbildung, Rätsel und Wörterbuch stammen aus den Originaldaten. Tier- und Flaggenbilder werden erst nach Rechteprüfung übernommen.'}</p>
      </div>
      <div className="progress-card" aria-live="polite">
        <strong>{done}</strong><span>{dual('نشاطًا أُنجز', 'Aktivitäten geschafft')}</span>
        <small>{dual('بلا حساب طفل وبلا تتبع', 'Kein Kinderkonto, kein Tracking')}</small>
      </div>
    </header>
    </>}

    {show('word-search') && <div id="word-search" tabIndex={-1}><ActivityShell locale={locale} title={dual('ابحث عن الكلمات', 'Wörtersuche')}
      objective={dual('العب واكتشف', 'Spielen und entdecken')}
      instruction={ar ? 'اختر كلمة، ثم اضغط حروفها المتجاورة في خط مستقيم بالترتيب، وبعدها اكتبها.' : 'Wähle ein Wort, tippe seine benachbarten Buchstaben in einer geraden Linie an und schreibe es dann.'}>
      <div className="level-switch" role="group" aria-label={dual('جولات بحث الكلمات', 'Runden der Wörtersuche')}>
        {wordSearchRounds.map((r, i) => <button key={r.id} type="button" aria-pressed={searchRound === i}
          onClick={() => { setSearchRound(i); setSearchTarget(0); setSearchSeq([]); setSearchPath([]); setFoundWords([]); setSearchMsg(''); setSearchWrite(''); setSearchWritten([]); }}>
          {ar ? `الجولة ${r.id}: ${r.titleAr}` : `Runde ${r.id}: ${r.titleDe}`}<small>{dual('أصلية', 'Original')}</small>
        </button>)}
      </div>
      <p><strong>{foundWords.length} / 6</strong> ⭐ · {dual('الكلمات المطلوبة', 'Gesuchte Wörter')}</p>
      <div className="word-grid">
        {round.words.map((word, i) => <button key={word.ar} type="button" className="word-card legacy-select"
          aria-pressed={searchTarget === i} disabled={foundWords.includes(word.ar)}
          onClick={() => { setSearchTarget(i); setSearchSeq([]); setSearchPath([]); }}>
          <span aria-hidden="true">{word.emoji}</span><strong lang="ar" dir="rtl">{word.ar}</strong>
          <span lang="de" dir="ltr">{word.de}</span>
          <small>{searchWritten.includes(word.ar) ? '⭐' : foundWords.includes(word.ar) ? dual('اكتبها بالأسفل', 'Schreibe es unten') : dual('ابحث عنها أولًا', 'Erst finden')}</small>
        </button>)}
      </div>
      <div className="legacy-grid" dir="rtl" role="group" aria-label={dual('شبكة الحروف', 'Buchstabenfeld')}>
        {grid.flatMap((row, r) => row.map((ch, c) => <button key={`${r}-${c}`} type="button" className="legacy-cell"
          aria-pressed={searchPath.some((p) => p.r === r && p.c === c)}
          aria-label={`${ch} ${r + 1}-${c + 1}`}
          onPointerEnter={(e) => { if (e.buttons & 1) e.currentTarget.click(); }}
          onClick={() => {
            if (searchPath.some((p) => p.r === r && p.c === c)) return;
            const target = round.words[searchTarget]!;
            const next = [...searchSeq, ch];
            const last = searchPath[searchPath.length - 1];
            const prev = searchPath[searchPath.length - 2];
            const adjacent = !last || (Math.abs(r - last.r) <= 1 && Math.abs(c - last.c) <= 1 && !(r === last.r && c === last.c));
            const straight = !last || !prev || (r - last.r === last.r - prev.r && c - last.c === last.c - prev.c);
            if (adjacent && straight && target.ar.startsWith(next.join(''))) {
              setSearchSeq(next); setSearchPath([...searchPath, { r, c }]);
              if (next.join('') === target.ar) {
                const found = [...foundWords, target.ar]; setFoundWords(found); setSearchSeq([]); setSearchPath([]);
                setSearchMsg(found.length === round.words.length
                  ? (ar ? '🎉 وجدت الكلمات الست كلها! اكتب آخر كلمة.' : '🎉 Alle sechs Wörter gefunden! Schreibe das letzte.')
                  : (ar ? `وجدت «${target.ar}»! اكتبها الآن.` : `Du hast „${target.ar}“ gefunden! Schreibe es jetzt.`));
                record(`legacy-wordsearch-${round.id}-${target.ar}`, true);
                const nextTarget = round.words.findIndex((x) => !found.includes(x.ar));
                if (nextTarget >= 0) setSearchTarget(nextTarget);
              }
            } else { setSearchSeq([]); setSearchPath([]); setSearchMsg(ar ? 'اختر حروفًا متجاورة في خط مستقيم، وابدأ من أول حرف.' : 'Wähle benachbarte Buchstaben in einer geraden Linie, beginnend mit dem ersten.'); }
          }}>{ch}</button>))}
      </div>
      <p aria-live="polite">{searchMsg}</p>
      {foundWords.length > 0 && <>
        <h3>{dual('اكتبها بإصبعك هنا', 'Schreibe es hier mit dem Finger')}</h3>
        <FingerCanvas ar={ar} onStrokeChange={setSearchStrokes}
          label={dual('لوحة كتابة الكلمة التي وجدتها', 'Schreibfläche für das gefundene Wort')}
          guide={searchWritten.length ? searchWritten[searchWritten.length - 1]! : ''} />
        <button type="button" className="button button--secondary" disabled={!searchStrokes}
          onClick={() => {
            const word = foundWords[foundWords.length - 1]!;
            if (!searchWritten.includes(word)) {
              setSearchWritten([...searchWritten, word]);
              record(`legacy-wordsearch-write-${round.id}-${word}`, true);
            }
            setSearchMsg(ar ? 'أحسنت! كتبتها بإصبعك ⭐' : 'Gut gemacht! Mit dem Finger geschrieben ⭐');
          }}>{dual('انتهيت من الكتابة', 'Fertig geschrieben')}</button>
      </>}
      <div className="sound-row">
        <button type="button" className="button button--quiet"
          onClick={() => { setSearchSeq([]); setSearchPath([]); setSearchMsg(''); }}>
          {dual('امسح الاختيار', 'Auswahl löschen')}</button>
        <button type="button" className="button button--quiet"
          onClick={() => { const n = (searchRound + 1) % wordSearchRounds.length; setSearchRound(n);
            setSearchTarget(0); setSearchSeq([]); setSearchPath([]); setFoundWords([]); setSearchMsg(''); setSearchWrite(''); setSearchWritten([]); }}>
          {dual('الجولة التالية', 'Nächste Runde')}</button>
        <button type="button" className="button button--quiet"
          onClick={() => { setSearchTarget(0); setSearchSeq([]); setSearchPath([]); setFoundWords([]); setSearchMsg(''); setSearchWrite(''); setSearchWritten([]); }}>
          {dual('ابدأ من جديد', 'Von vorne')}</button>
      </div>
      <label className="intro-field">{dual('اكتب الكلمة التي وجدتها', 'Schreibe das gefundene Wort')}
        <input value={searchWrite} onChange={(e) => setSearchWrite(e.target.value)} dir="rtl" lang="ar" />
      </label>
      <button type="button" className="button button--primary" onClick={() => {
        const word = searchWrite.trim();
        const ok = foundWords.includes(word);
        setSearchMsg(ok ? (ar ? 'رائع، كتبتها صح! ⭐' : 'Sehr gut, richtig geschrieben! ⭐') : (ar ? 'جرّب كلمة وجدتها في الشبكة.' : 'Versuche ein Wort, das du gefunden hast.'));
        if (ok && !searchWritten.includes(word)) { setSearchWritten([...searchWritten, word]); record(`legacy-wordsearch-write-${round.id}-${word}`, true); }
      }}>{dual('تحقق', 'Prüfen')}</button>
    </ActivityShell></div>}

    {show('words-from-letters') && <div id="words-from-letters" tabIndex={-1}><ActivityShell locale={locale} title={dual('من حروفي أصنع كلمات', 'Wörter aus meinen Buchstaben')}
      objective={dual('للمعلم والطفل', 'Für Lehrkraft und Kind')}
      instruction={ar ? 'علّم الحروف التي درستموها، وسنقترح كلمات لا تستخدم إلا هذه الحروف. يمكن تكرار الحرف داخل الكلمة.' : 'Wähle die gelernten Buchstaben. Wir zeigen passende Wörter; ein Buchstabe darf sich wiederholen.'}>
      <p><strong>{learned.length} / 28</strong></p>
      <div className="choice-grid" role="group" aria-label={dual('اختر الحروف المتعلمة', 'Gelernte Buchstaben wählen')}>
        {letters.map((letter) => <button key={letter.id} type="button" className="choice-button legacy-letter-toggle"
          aria-pressed={learned.includes(letter.glyph)} aria-label={`${letter.glyph} ${letter.nameAr}`}
          onClick={() => setLearned((s) => s.includes(letter.glyph) ? s.filter((x) => x !== letter.glyph) : [...s, letter.glyph])}>
          <span className="choice-letter" lang="ar" dir="rtl">{letter.glyph}</span>
        </button>)}
      </div>
      <p className="hint">{ar ? 'ملاحظة للمعلم: نراعي أشكال الألف والهمزة، ونحسب التاء المربوطة من حرف التاء؛ راجع الكلمات قبل اعتمادها.' : 'Hinweis: Alif-/Hamza-Formen werden beachtet, ة zählt zu ت. Bitte Wörter vorher prüfen.'}</p>
      <div className="word-grid" aria-live="polite">
        {fromLetters.map((word) => <div key={word.ar} className="word-card">
          <span aria-hidden="true">{word.emoji}</span><strong lang="ar" dir="rtl">{word.ar}</strong><span lang="de" dir="ltr">{word.de}</span>
        </div>)}
      </div>
      {!fromLetters.length && <p>{ar ? 'اختر حروفًا أكثر لتظهر كلمات مناسبة.' : 'Wähle mehr Buchstaben, damit passende Wörter erscheinen.'}</p>}
    </ActivityShell></div>}

    {show('build-word') && <div id="build-word" tabIndex={-1}><ActivityShell locale={locale} title={dual('كوّن كلمة من الحروف', 'Wort aus Buchstaben bilden')}
      objective={dual('شاهد الحروف منفصلة ثم اكتبها متصلة', 'Verbinde die Buchstaben')}
      instruction={ar ? `الكلمة ${buildIndex + 1} من 30 وتعني ${buildWord.de}. اجمع الحروف ثم اكتب الكلمة بإصبعك.` : `Wort ${buildIndex + 1} von 30, es bedeutet ${buildWord.de}. Verbinde die Buchstaben und schreibe das Wort.`}>
      <div className="level-switch" role="group" aria-label={dual('مستوى تكوين الكلمة', 'Stufe Wort bilden')}>
        {(['easy','medium','hard'] as const).map((lvl) => <button key={lvl} type="button" aria-pressed={buildLevel === lvl}
          onClick={() => { setBuildLevel(lvl); setBuildIndex(0); setBuildSeq([]); setBuildMsg(''); }}>
          {lvl === 'easy' ? dual('سهل', 'Leicht') : lvl === 'medium' ? dual('متوسط', 'Mittel') : dual('صعب', 'Schwer')}</button>)}
      </div>
      <p className="word-prompt" aria-hidden="true">{buildWord.emoji}</p>
      <div className="build-slots" lang="ar" dir="rtl" aria-live="polite" aria-label={dual(`الكلمة المبنية: ${buildSeq.join('') || 'فارغة'}`, `Gebautes Wort: ${buildSeq.join('') || 'leer'}`)}>
        {[...buildPlain].map((_, i) => <span key={i}>{buildSeq[i] ?? 'ـ'}</span>)}
      </div>
      <div className="choice-grid" role="group" aria-label={dual('حروف منفصلة', 'Getrennte Buchstaben')}>
        {separated.map(({ c, key }, i) => {
          const used = separated.slice(0, i + 1).filter((x) => x.c === c).length <= buildSeq.filter((x) => x === c).length;
          return <button key={key} type="button" className="choice-button" disabled={used} aria-label={c}
            onClick={() => {
              const next = [...buildSeq, c]; setBuildSeq(next);
              if (next.length === [...buildPlain].length) {
                const ok = next.join('') === buildPlain;
                setBuildMsg(ok ? (ar ? `رائع، كوّنت «${buildWord.ar}»! اكتبها الآن.` : `Sehr gut, „${buildWord.ar}“! Schreibe es jetzt.`) : (ar ? 'حاول مرة أخرى من اليمين.' : 'Versuche es noch einmal von rechts.'));
                record(`legacy-buildword-${buildIndex + 1}`, ok);
              }
            }}><span className="choice-letter" lang="ar" dir="rtl">{c}</span></button>;
        })}
      </div>
      <p aria-live="polite">{buildMsg}</p>
      <div className="forms-grid" aria-label={dual('أشكال الحروف للمساعدة', 'Formen als Hilfe')}>
        {[...new Set([...buildPlain])].map((ch) => {
          const letter = letters.find((l) => l.glyph === ch || (ch === 'ة' && l.glyph === 'ت'));
          return <div key={ch}><strong lang="ar" dir="rtl">{ch}</strong>
            <span lang="ar" dir="rtl">{letter ? letter.forms.join(' · ') : ch}</span>
            <small>{letter && !letter.connects ? dual('الأحمر: يتوقف الاتصال بعده', 'Verbindung stoppt danach') : dual('يتصل بما بعده', 'Verbindet sich weiter')}</small>
          </div>;
        })}
      </div>
      <FingerCanvas ar={ar} label={dual(`لوحة كتابة كلمة ${buildWord.ar}`, `Schreibfläche für ${buildWord.ar}`)} guide={buildMsg.includes('رائع') || buildMsg.includes('Sehr gut') ? buildWord.ar : ''} />
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setBuildSeq([]); setBuildMsg(''); }}>{dual('ابدأ من جديد', 'Noch einmal')}</button>
        <button type="button" className="button button--primary" onClick={() => { setBuildIndex((buildIndex + 1) % 30); setBuildSeq([]); setBuildMsg(''); }}>{dual('الكلمة التالية', 'Nächstes Wort')}</button>
      </div>
    </ActivityShell></div>}

    {show('guesser') && <div id="guesser" tabIndex={-1}><ActivityShell locale={locale} title={dual('مخمّن الكلمات', 'Wort-Rätsel')}
      objective={dual('خمّن الحروف ثم اكتب الكلمة', 'Errate die Buchstaben')}
      instruction={ar ? 'خمّن حروف الكلمة واكتشفها، ثم اكتبها. لديك 6 قلوب.' : 'Errate die Buchstaben, entdecke das Wort und schreibe es. Du hast 6 Herzen.'}>
      <div className="guesser-top">
        <svg className="guesser-drawing" viewBox="0 0 100 100" role="img"
          aria-label={dual(`رسم يظهر تدريجيًا: ${wrongGuesses} من 6`, `Zeichnung erscheint: ${wrongGuesses} von 6`)}>
          {wrongGuesses > 0 && <circle cx="50" cy="26" r="14" fill="none" stroke="#334155" strokeWidth="4" />}
          {wrongGuesses > 1 && <line x1="50" y1="40" x2="50" y2="68" stroke="#334155" strokeWidth="4" strokeLinecap="round" />}
          {wrongGuesses > 2 && <line x1="50" y1="48" x2="30" y2="60" stroke="#334155" strokeWidth="4" strokeLinecap="round" />}
          {wrongGuesses > 3 && <line x1="50" y1="48" x2="70" y2="60" stroke="#334155" strokeWidth="4" strokeLinecap="round" />}
          {wrongGuesses > 4 && <line x1="50" y1="68" x2="34" y2="90" stroke="#334155" strokeWidth="4" strokeLinecap="round" />}
          {wrongGuesses > 5 && <line x1="50" y1="68" x2="66" y2="90" stroke="#334155" strokeWidth="4" strokeLinecap="round" />}
        </svg>
        <div>
          <p aria-live="polite" style={{ color: '#dc2626', fontSize: '1.4rem' }}>
            {'♥ '.repeat(hearts)}{'♡ '.repeat(6 - hearts)} · {dual('المحاولات المتبقية', 'Versuche übrig')}</p>
          <p className="hint-box"><strong>💡 {dual('تلميح', 'Tipp')}:</strong>{' '}
            <span lang="ar" dir="rtl">{guessWord.hintAr}</span> · <span lang="de" dir="ltr">{guessWord.hintDe}</span></p>
        </div>
      </div>
      <div className="build-slots" lang="ar" dir="rtl" aria-label={dual('حروف الكلمة المخمنة', 'Erratene Buchstaben')}>
        {[...guessPlain].map((c, i) => <span key={i}>{guessed.includes(c) || hearts === 0 ? c : 'ـ'}</span>)}
      </div>
      <div className="choice-grid" role="group" aria-label={dual('اختر حرفًا لتخمين الكلمة', 'Buchstaben wählen')}>
        {letters.map((letter) => <button key={letter.id} type="button" className="choice-button legacy-letter-toggle"
          disabled={guessed.includes(letter.glyph) || hearts === 0 || guessSolved} aria-label={letter.glyph}
          onClick={() => {
            const next = [...guessed, letter.glyph]; setGuessed(next);
            const solved = [...guessPlain].every((c) => next.includes(c));
            if (solved) { setGuessMsg(ar ? `اكتشفت «${guessWord.ar}»! اكتبها الآن.` : `Du hast „${guessWord.ar}“ entdeckt! Schreibe es jetzt.`); record(`legacy-guesser-${guessIndex}`, true); }
          }}><span className="choice-letter" lang="ar" dir="rtl">{letter.glyph}</span></button>)}
      </div>
      {hearts === 0 && <p>{ar ? `الكلمة هي «${guessWord.ar}». جرّب كلمة جديدة.` : `Das Wort ist „${guessWord.ar}“. Versuche ein neues Wort.`}</p>}
      <p aria-live="polite">{guessMsg}</p>
      {(guessSolved || hearts === 0) && <>
        <h3>{dual('اكتب الكلمة بإصبعك', 'Schreibe das Wort mit dem Finger')}</h3>
        <FingerCanvas ar={ar} label={dual('لوحة كتابة الكلمة المخمنة', 'Schreibfläche für das erratene Wort')}
          guide={guessWritten ? guessWord.ar : ''} />
      </>}
      <label className="intro-field">{dual('اكتب الكلمة كاملة', 'Schreibe das ganze Wort')}
        <input value={guessWrite} onChange={(e) => setGuessWrite(e.target.value)} dir="rtl" lang="ar" />
      </label>
      <div className="sound-row">
        <button type="button" className="button button--primary" onClick={() => {
          const ok = guessWrite.trim().replace(/[\u064B-\u0652]/g, '') === guessPlain;
          setGuessMsg(ok ? (ar ? 'رائع، كتبتها صح! ⭐' : 'Sehr gut, richtig! ⭐') : (ar ? 'قارنها بالحروف المكتشفة وحاول مرة أخرى.' : 'Vergleiche mit den entdeckten Buchstaben.'));
          if (ok && !guessWritten) { setGuessWritten(true); record(`legacy-guesser-write-${guessIndex}`, true); }
        }}>{dual('تحقق', 'Prüfen')}</button>
        <button type="button" className="button button--quiet" onClick={() => { setGuessIndex(guessIndex + 1); setGuessed([]); setGuessWrite(''); setGuessMsg(''); setGuessWritten(false); }}>{dual('كلمة جديدة', 'Neues Wort')}</button>
      </div>
    </ActivityShell></div>}

    {show('animal-catch') && <div id="animal-catch" tabIndex={-1}><ActivityShell locale={locale} title={dual('حديقة الحيوانات والحروف', 'Tiere und Buchstaben')}
      objective={dual('اصطد 10 طيور تحمل أشكال الحرف', 'Fange 10 Vögel')}
      instruction={ar ? `ساعد ${animal.animalAr} في اصطياد 10 طيور تحمل أشكال حرف ${animal.letterNameAr}.` : `Hilf ${animal.animalDe}, 10 Vögel mit Formen von ${animal.letterNameDe} zu fangen.`}>
      {!lockAnimal && <div className="level-switch" role="group" aria-label={dual('اختر لعبة الحيوان', 'Tierspiel wählen')}>
        {animalGames.map((game, i) => <button key={game.letter} type="button" aria-pressed={animalIndex === i}
          onClick={() => { setAnimalIndex(i); setCatchSeed(catchSeed + 1); }}>
          <span className="animal-choice-animal" aria-hidden="true"><HunterPortraitSvg letter={game.letter} /></span> {ar ? `${game.animalAr} وحرف ${game.letterNameAr}` : `${game.animalDe} · ${game.letterNameDe}`}
        </button>)}
      </div>}
      <AnimatedCatchGame key={`${animal.letter}-${catchSeed}`} game={animal} ar={ar}
        onComplete={() => record(`legacy-animal-${animal.letter}`, true)} />
    </ActivityShell></div>}

    {show('heroes') && <div id="heroes" tabIndex={-1}><ActivityShell locale={locale} title={dual('أبطال الحروف', 'Buchstaben-Helden')}
      objective={dual('تحدي التسديد', 'Schuss-Challenge')}
      instruction={ar ? 'اختر حرفًا، ثم اسحب الكرة نحو المرمى الذي يحمل الشكل المطلوب. لديك 10 كرات.' : 'Wähle einen Buchstaben und ziehe den Ball in das Tor mit der gesuchten Form. Du hast 10 Bälle.'}>
      {heroPhase === 'choose' && <>
        <p className="word-prompt" aria-hidden="true">🏆 ⚽ 🌈</p>
        <h3>{dual('اختر حرفك!', 'Wähle deinen Buchstaben!')}</h3>
        <p>{ar ? 'اختر أي حرف من الحروف العربية، والعب وتعلّم أشكاله المختلفة.' : 'Wähle einen arabischen Buchstaben und lerne seine Formen.'}</p>
        <div className="heroes-letter-grid" role="group" aria-label={dual('اختر الحرف', 'Buchstaben wählen')}>
          {letters.map((letter) => (
            <button key={letter.id} type="button" className="heroes-letter-card"
              aria-pressed={heroLetterId === letter.id} aria-label={`${letter.glyph} ${letter.nameAr}`}
              onClick={() => { unlockHeroAudio(); setHeroLetterId(letter.id); setHeroPhase('confirm'); }}>
              {letter.glyph}
            </button>
          ))}
        </div>
      </>}
      {heroPhase === 'confirm' && (
        <div className="heroes-confirm">
          <div className="heroes-big-letter" lang="ar" dir="rtl" aria-hidden="true">{heroLetter.glyph}</div>
          <h3>{ar ? `اخترت حرف ${heroLetter.nameAr}` : `Du hast ${heroLetter.nameDe} gewählt`}</h3>
          <p>{ar ? `اسحب الكرة إلى المرمى الذي يحمل شكل حرف ${heroLetter.nameAr}. وعلى ظهر تيشيرت اللاعب اسم «${heroJerseyWord}» وحرفه الأول منوّر.` : `Ziehe den Ball in das Tor mit der Form von ${heroLetter.nameDe}. Auf dem Trikot steht «${heroJerseyWord}» mit leuchtendem Anfangsbuchstaben.`}</p>
          <div className="sound-row" style={{ justifyContent: 'center' }}>
            <button type="button" className="catch-start-button"
              onClick={() => { unlockHeroAudio(); setShot(0); setGoals(0); setHeroMsg(''); setHeroReady(false); setHeroPhase('play'); }}>
              {ar ? 'ابدأ التسديد' : 'Schießen starten · ابدأ التسديد'}
            </button>
            <button type="button" className="button button--quiet" onClick={() => setHeroPhase('choose')}>
              {dual('اختر حرفًا آخر', 'Anderen Buchstaben wählen')}
            </button>
          </div>
        </div>
      )}
      {heroPhase === 'play' && <>
      <p aria-live="polite">{dual(`سدّد نحو شكل حرف ${heroLetter.nameAr} · ${Math.min(shot, 10)}/10 · تبقّى ${Math.max(0, 10 - shot)} كرات`, `Schieße auf die Form von ${heroLetter.nameDe} · ${Math.min(shot, 10)}/10 · Noch ${Math.max(0, 10 - shot)} Bälle`)} ⚽ {heroMsg}</p>
      <p className="catch-hud" style={{ position: 'static', display: 'inline-block' }} aria-hidden="true">
        <span className="catch-dots">{Array.from({ length: 10 }, (_, i) =>
          <span key={i} data-on={i < goals} />)}</span>
      </p>
      <p className="word-prompt" lang="ar" dir="rtl">{heroTargetForm}</p>
      <div className="sound-row" style={{ justifyContent: 'center' }}>
        <button type="button" className="button button--quiet" data-testid="heroes-sound"
          aria-pressed={heroSound} data-audio-ready={heroAudioReady}
          onClick={() => { unlockHeroAudio(); setHeroSound(!heroSound); }}>
          {heroSound ? (heroAudioReady ? dual('🔊 الصَّوْتُ جَاهِزٌ', '🔊 Ton bereit') : dual('🔊 فَعِّلِ الصَّوْتَ', '🔊 Ton aktivieren')) : dual('🔇 كَتْمٌ', '🔇 Stumm')}
        </button>
      </div>
      <div className="heroes-arena heroes-stadium" onPointerDownCapture={unlockHeroAudio}
        data-hero-sound={heroSoundCue?.kind ?? 'none'} data-hero-sound-count={heroSoundCue?.count ?? 0}>
        <Suspense fallback={<p className="heroes3d-loading">{dual('جارٍ تجهيز الملعب ثلاثي الأبعاد…', '3D-Platz wird geladen…')}</p>}>
          <Heroes3D ref={heroes3dRef} goals={heroGoals} shotKey={shot}
            jerseyLetter={heroLetter.glyph} jerseyFirstForm={heroLetter.forms[0]!} jerseyWord={heroJerseyWord} jerseyNumber={heroLetter.id}
            disabled={heroLocked || shot >= 10} calm={reducedMotion} ar={ar}
            onShot={handleHeroShot} onReady={() => setHeroReady(true)} />
        </Suspense>
        <div className="word-grid heroes-goal-buttons" role="group" aria-label={dual('مرامٍ تحمل أشكال الحروف: صوّب بالسحب أو اضغط مرمى', 'Tore mit Buchstabenformen: ziehen oder Tor antippen')}>
          {heroGoals.map((goal, i) => <button key={goal.key} type="button" disabled={shot >= 10 || heroLocked || !heroReady}
            data-goal-key={goal.key}
            className={`word-card legacy-select heroes-goal-card${hitGoal === goal.key ? ' heroes-goal-hit' : ''}`}
            aria-label={`${dual('سدّد نحو مرمى يحمل', 'Schieße auf das Tor mit')} ${goal.form}`}
            onClick={() => { unlockHeroAudio(); setHitGoal(goal.key); heroes3dRef.current?.shootAtGoal(i); }}>
            <span aria-hidden="true">🥅</span><strong lang="ar" dir="rtl">{goal.form}</strong>
          </button>)}
        </div>
      </div>
      {shot >= 10 && <p><strong>{dual(`انتهت اللعبة: ${goals} أهداف من 10 ⭐ ${'⭐'.repeat(Math.min(goals, 10))}`, `Spiel beendet: ${goals} Tore von 10`)}</strong></p>}
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setShot(0); setGoals(0); setHeroMsg(''); }}>{dual('العب من جديد', 'Noch einmal spielen')}</button>
        <button type="button" className="button button--quiet" onClick={() => setHeroPhase('choose')}>{dual('اختر حرفًا آخر', 'Anderen Buchstaben wählen')}</button>
      </div>
      </>}
    </ActivityShell></div>}

    {show('picture-letter') && <div id="picture-letter" tabIndex={-1}><ActivityShell locale={locale} title={dual('لعبة الصورة والحرف', 'Bild-Buchstaben-Spiel')}
      objective={dual('أي حرف يناسب الصورة؟', 'Welcher Buchstabe passt?')}
      instruction={ar ? 'استمع إلى الحروف بالضغط عليها، ثم اضغط مرة أخرى لاختيار الحرف المناسب. كل إجابة صحيحة = نقطة.' : 'Höre die Buchstaben an und tippe dann noch einmal, um den richtigen zu wählen. Jede richtige Antwort gibt einen Punkt.'}>
      <p aria-live="polite"><strong>⭐ {pictureScore} {dual('نقاط', 'Punkte')}</strong></p>
      <p className="word-prompt" aria-hidden="true">{pictureWord.emoji}</p>
      <p style={{ textAlign: 'center' }}><strong lang="de" dir="ltr">{pictureWord.de}</strong></p>
      <div className="choice-grid" role="group" aria-label={dual('استمع ثم اختر الحرف المناسب', 'Anhören und passenden Buchstaben wählen')}>
        {pictureOptions.map((glyph) => {
          const first = [...pictureWord.ar.replace(/[\u064B-\u0652]/g, '')][0];
          const state = pictureSolved && glyph === first ? 'correct'
            : pictureWrong === glyph ? 'wrong'
            : pictureListened === glyph ? 'listening' : undefined;
          return <button key={glyph} type="button" className="choice-button picture-option" data-state={state}
            aria-label={glyph} disabled={pictureSolved}
            onClick={() => {
              const letter = letters.find((l) => l.glyph === glyph);
              try {
                const u = new SpeechSynthesisUtterance(letter?.nameAr ?? glyph);
                u.lang = 'ar'; u.rate = 0.8; window.speechSynthesis.speak(u);
              } catch { /* sound optional */ }
              if (pictureListened !== glyph) {
                setPictureListened(glyph); setPictureWrong(null);
                setPictureMsg(ar ? `سمعت حرف ${letter?.nameAr ?? glyph}. اضغط مرة أخرى إن كان هو المناسب.` : `Du hast ${letter?.nameDe ?? glyph} gehört. Tippe noch einmal, wenn er passt.`);
                return;
              }
              const ok = glyph === first;
              if (ok) { setPictureSolved(true); setPictureScore(pictureScore + 1); }
              else setPictureWrong(glyph);
              setPictureMsg(ok
                ? (ar ? `أحسنت! الحرف هو ${glyph} · ${letter?.nameAr ?? ''} ⭐` : `Gut gemacht! Der Buchstabe ist ${glyph}. ⭐`)
                : (ar ? `حاول مرة أخرى! استمع إلى حرف آخر.` : 'Versuche es noch einmal! Höre einen anderen Buchstaben.'));
              record(`legacy-picture-${pictureWord.ar}`, ok);
            }}><span className="choice-letter" lang="ar" dir="rtl">{glyph}</span></button>;
        })}
      </div>
      <p aria-live="polite">{pictureMsg}</p>
      <button type="button" className="button button--primary" onClick={() => {
        setPictureIndex(pictureIndex + 1); setPictureMsg(''); setPictureSolved(false);
        setPictureListened(null); setPictureWrong(null);
      }}>{dual('الصورة التالية', 'Nächstes Bild')}</button>
    </ActivityShell></div>}

    {show('flags') && <div id="flags" tabIndex={-1}><ActivityShell locale={locale} title={dual('خمّن الدولة وكوّن اسمها', 'Land erraten und Namen bilden')}
      objective={dual('بديل نصي آمن للعبة الأعلام', 'Sichere Text-Alternative zum Flaggen-Spiel')}
      instruction={ar ? 'تعرّف على العلم، رتّب الحروف، ثم اكتب اسم البلد بإصبعك. أعلامنا مرسومة أصلية مبسطة.' : 'Erkenne die Flagge, ordne die Buchstaben und schreibe den Ländernamen mit dem Finger.'}>
      <p><strong>🌍 {countryIndex % countryItems.length + 1} / {countryItems.length}</strong></p>
      <div className="flag-stage">
        <FlagSvg countryAr={country.ar} />
        <p><strong>{dual('ما اسم هذه الدولة؟', 'Wie heißt dieses Land?')}</strong></p>
        <div className="sound-row">
          <button type="button" className="button button--quiet" aria-pressed={countryInfo}
            onClick={() => setCountryInfo(!countryInfo)}>
            {dual('معلومة عن الدولة', 'Info anzeigen')}</button>
          <button type="button" className="button button--quiet"
            onClick={() => { setCountryIndex(countryIndex + 1); setCountrySeq([]); setCountryMsg(''); setCountryInfo(false); setCountrySolved(false); }}>
            {dual('تخطَّ هذه الدولة', 'Überspringen')}</button>
        </div>
        {countryInfo && <p aria-live="polite">{country.ar === 'كوردستان'
          ? (ar ? 'كوردستان علم إقليمي/قوميًا، وليس دولة عربية مستقلة. نتعرّف على أعلام 22 دولة عضوًا في جامعة الدول العربية بالإضافة إليه.' : 'Kurdistan ist eine Regionalflagge, kein unabhängiger arabischer Staat.')
          : (ar ? `عاصمة هذه الدولة هي ${country.capitalAr}.` : `Die Hauptstadt ist ${country.capitalDe}.`)}</p>}
      </div>
      <div className="build-slots" lang="ar" dir="rtl" aria-live="polite">
        {[...country.ar.replace(/\s/g, '')].map((_, i) => <span key={i}>{countrySeq[i] ?? 'ـ'}</span>)}
      </div>
      <div className="choice-grid" role="group" aria-label={dual('رتّب حروف اسم الدولة', 'Buchstaben des Ländernamens ordnen')}>
        {countryLetters.map(({ c, key }, i) => {
          const used = countryLetters.slice(0, i + 1).filter((x) => x.c === c).length <= countrySeq.filter((x) => x === c).length;
          return <button key={key} type="button" className="choice-button" disabled={used} aria-label={c}
            onClick={() => {
              const next = [...countrySeq, c]; setCountrySeq(next);
              if (next.length === [...country.ar.replace(/\s/g, '')].length) {
                const ok = next.join('') === country.ar.replace(/\s/g, '');
                setCountrySolved(ok); setCountryMsg(ok ? (ar ? `رائع، الدولة هي ${country.ar} (${country.de})! ⭐` : `Sehr gut, das Land ist ${country.ar} (${country.de})! ⭐`) : (ar ? 'راجع ترتيب الحروف من اليمين.' : 'Prüfe die Reihenfolge von rechts.'));
                record(`legacy-country-${country.ar}`, ok);
              }
            }}><span className="choice-letter" lang="ar" dir="rtl">{c}</span></button>;
        })}
      </div>
      <p aria-live="polite">{countryMsg}</p>
      <FingerCanvas ar={ar} label={dual(`لوحة كتابة اسم الدولة ${country.ar}`, `Schreibfläche für ${country.ar}`)} guide={countrySolved ? country.ar : ''} />
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setCountrySeq([]); setCountryMsg(''); setCountrySolved(false); }}>{dual('ابدأ من جديد', 'Noch einmal')}</button>
        <button type="button" className="button button--primary" onClick={() => { setCountryIndex(countryIndex + 1); setCountrySeq([]); setCountryMsg(''); setCountryInfo(false); setCountrySolved(false); }}>{dual('العلم التالي', 'Nächste Flagge')}</button>
      </div>
    </ActivityShell></div>}

    {show('name-wheel') && <div id="name-wheel" tabIndex={-1}><ActivityShell locale={locale} title={dual('عجلة الأسماء', 'Namensrad')}
      objective={dual('من عليه الدور؟ · للمعلم', 'Wer ist dran? · Für Lehrkräfte')}
      instruction={ar ? 'اكتب أسماء طلاب الفصل، لف العجلة، ودعها تختار صاحب الدور. الأسماء مؤقتة لهذه الحصة فقط ولا تُحفظ ولا تُرسل.' : 'Schreibe die Namen der Klasse auf und lass das Glücksrad entscheiden. Die Namen werden nicht gespeichert.'}>
      <h3>{dual('✍️ اكتب الاسم بقلمك', '✍️ Mit dem Stift schreiben')}</h3>
      <FingerCanvas ar={ar} label={dual('مساحة كتابة الاسم بالقلم', 'Schreibfläche für den Namen')} guide="" />
      <div className="sound-row">
        <label className="intro-field" style={{ flex: 1 }}>{dual('الاسم بعد مراجعته', 'Erkannter Name (bitte prüfen)')}
          <input value={reviewedName} onChange={(e) => setReviewedName(e.target.value)} dir="auto" autoComplete="off" />
        </label>
        <button type="button" className="button button--secondary" disabled={spinning}
          onClick={() => {
            const name = reviewedName.trim();
            if (!name) { setWheelMsg(ar ? 'راجع الاسم واكتبه في الخانة قبل إضافته.' : 'Bitte den Namen prüfen und eintragen.'); return; }
            setNamesText(namesText ? `${namesText}\n${name}` : name);
            setReviewedName(''); setWheelMsg('');
          }}>{dual('أضف الاسم', 'Name hinzufügen')}</button>
      </div>
      <p className="hint">{ar
        ? 'الكتابة بالقلم تُلتقط داخل المساحة، لكن قراءة الخط وتحويله تلقائيًا إلى اسم تحتاج خدمة تعرّف خارجية؛ راجع الاسم واكتبه في الخانة قبل إضافته.'
        : 'Die Handschrift bleibt in der Fläche; automatische Erkennung bräuchte einen externen Dienst. Bitte Namen prüfen und eintragen.'}</p>
      <label className="intro-field">{dual('أو اكتب أسماء الفصل معًا — أسماء الطلاب، كل اسم في سطر', 'Oder alle Namen zusammen — je ein Name pro Zeile')}
        <textarea value={namesText} onChange={(e) => setNamesText(e.target.value)} rows={5} dir="auto" />
      </label>
      <div className="sound-row">
        <button type="button" className="button button--secondary" disabled={spinning} onClick={() => {
          const names = namesText.split(/[\n,،;؛]+/).map((x) => x.trim()).filter(Boolean);
          if (!names.length) { setWheelMsg(ar ? 'اكتب اسمًا واحدًا على الأقل أولًا.' : 'Schreibe zuerst mindestens einen Namen.'); return; }
          setWheelMsg(''); setRemaining(names); setChosen([]); setWheelPick('');
        }}>{dual('جهّز العجلة', 'Rad vorbereiten')}</button>
        <button type="button" className="button button--primary" disabled={!remaining.length || spinning} onClick={() => {
          const pickIndex = Math.floor(Math.random() * remaining.length);
          const pick = remaining[pickIndex]!;
          const segment = 360 / remaining.length;
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const target = wheelAngle + (reduced ? 0 : 360 * 5)
            + ((360 - (pickIndex * segment + segment / 2) - (wheelAngle % 360)) % 360);
          setWheelAngle(target);
          setSpinning(true);
          window.setTimeout(() => {
            setWheelPick(pick);
            setRemaining(remaining.filter((_, i) => i !== pickIndex));
            setChosen([...chosen, pick]);
            setSpinning(false);
            record('legacy-name-wheel', true);
          }, reduced ? 50 : 4300);
        }}>🎡 {spinning ? dual('العجلة تلف…', 'Das Rad dreht sich…') : dual('لف العجلة', 'Rad drehen')}</button>
        <button type="button" className="button button--quiet" disabled={!chosen.length || spinning} onClick={() => { setRemaining([...remaining, ...chosen]); setChosen([]); setWheelPick(''); }}>{dual('أعد من تم اختيارهم', 'Ausgewählte zurücksetzen')}</button>
        <button type="button" className="button button--quiet" disabled={spinning} onClick={() => { setNamesText(''); setRemaining([]); setChosen([]); setWheelPick(''); setWheelMsg(''); }}>{dual('امسح الأسماء', 'Namen löschen')}</button>
      </div>
      {remaining.length > 0 && (
        <div className="wheel-wrap">
          <div className="wheel-pointer" aria-hidden="true">▼</div>
          <div className="wheel-disc" data-testid="name-wheel-disc" role="img"
            aria-label={dual(`عجلة فيها ${remaining.length} أسماء`, `Rad mit ${remaining.length} Namen`)}
            style={{
              transform: `rotate(${wheelAngle}deg)`,
              background: `conic-gradient(${remaining.map((_, i) =>
                `${['#fde68a', '#a7f3d0', '#bfdbfe', '#fbcfe8', '#ddd6fe', '#fed7aa'][i % 6]} ${(i * 360) / remaining.length}deg ${((i + 1) * 360) / remaining.length}deg`).join(', ')})`,
            }}>
            {remaining.map((name, i) => {
              const mid = ((i + 0.5) * 360) / remaining.length;
              return <span key={`${i}-${name}`} aria-hidden="true"
                style={{ transform: `rotate(${mid - 90}deg) translateX(4.6rem) rotate(90deg) translate(-50%,-50%)` }}>{name}</span>;
            })}
            <div className="wheel-hub" aria-hidden="true">🎡</div>
          </div>
        </div>
      )}
      {wheelMsg && <p aria-live="polite">{wheelMsg}</p>}
      {wheelPick && <p className="word-prompt" aria-live="polite">🎡 {wheelPick}</p>}
      <p>{dual(`المتبقي: ${remaining.length} · تم اختيارهم: ${chosen.length}`, `Übrig: ${remaining.length} · Schon dran: ${chosen.length}`)}</p>
      <div className="dictation-grid">
        <section className="word-card"><h3>{dual('المتبقي', 'Übrig')}</h3><p>{remaining.join(' · ') || '—'}</p></section>
        <section className="word-card"><h3>{dual('تم اختيارهم', 'Schon dran')}</h3><p>{chosen.join(' · ') || '—'}</p></section>
      </div>
      <p className="hint">{ar ? 'لا توجد قراءة خط خارجية؛ اكتب الاسم أو راجعه بنفسك قبل إضافته.' : 'Keine externe Handschrifterkennung; Namen bitte selbst prüfen.'}</p>
    </ActivityShell></div>}
  </article>;
}
