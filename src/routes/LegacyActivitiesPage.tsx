import { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { letters } from '../data/letters';
import {
  animalGames, buildWordLevels, buildWords, countryItems, guesserWords, heroLetters,
  wordSearchGrid, wordSearchRounds, wordsFromLetters,
} from '../data/legacyActivities';
import { ActivityShell, useProgress } from '../learning/engine';
import { AnimatedCatchGame } from '../components/AnimatedCatchGame';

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

function FingerCanvas({ label, guide }: { label: string; guide: string }) {
  const [strokes, setStrokes] = useState<string[]>([]);
  const drawing = useRef<string | null>(null);
  const ref = useRef<SVGSVGElement | null>(null);
  const point = (e: React.PointerEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    return `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)},${(((e.clientY - rect.top) / rect.height) * 62).toFixed(1)}`;
  };
  return <div>
    <svg ref={ref} className="writing-canvas legacy-canvas" viewBox="0 0 100 62" role="img" aria-label={label}
      onPointerDown={(e) => { drawing.current = point(e); setStrokes((s) => [...s, drawing.current!]); }}
      onPointerMove={(e) => {
        if (!drawing.current) return;
        drawing.current = `${drawing.current} ${point(e)}`;
        setStrokes((s) => [...s.slice(0, -1), drawing.current!]);
      }}
      onPointerUp={() => { drawing.current = null; }} onPointerLeave={() => { drawing.current = null; }}>
      <line x1="2" y1="46" x2="98" y2="46" className="writing-baseline" />
      <text x="50" y="44" textAnchor="middle" className="writing-guide" opacity="0.25">{guide}</text>
      {strokes.map((points, i) => <polyline key={i} points={points} fill="none" stroke="#174f70" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
    <button type="button" className="button button--quiet" onClick={() => setStrokes([])}>امسح · Löschen</button>
  </div>;
}

export function LegacyActivitiesPage({ only, embedded = false, animalLetter, lockAnimal = false }: {
  only?: string; embedded?: boolean; animalLetter?: string | undefined; lockAnimal?: boolean | undefined;
} = {}) {
  const show = (id: string) => !only || only === id;
  const { locale } = useApp();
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
  const [ballPos, setBallPos] = useState<{ x: number; y: number }>({ x: 50, y: 92 });
  const [hitGoal, setHitGoal] = useState<string | null>(null);
  const [heroLocked, setHeroLocked] = useState(false);
  const heroesRef = useRef<HTMLDivElement | null>(null);
  const heroTargetForm = heroLetter.forms[shot % 4]!;
  const heroGoals = useMemo(() => {
    const others = letters.filter((l) => l.id !== heroLetter.id).slice(shot % 20, (shot % 20) + 2);
    return [heroTargetForm, ...others.map((l) => l.forms[shot % 4]!)]
      .map((form, i) => ({ form, key: `${i}-${form}`, correct: i === 0 }))
      .sort((a, b) => ((a.key.charCodeAt(0) * 5 + shot) % 7) - ((b.key.charCodeAt(0) * 5 + shot) % 7));
  }, [heroLetter, heroTargetForm, shot]);

  // Name wheel (session only)
  const [namesText, setNamesText] = useState('');
  const [remaining, setRemaining] = useState<string[]>([]);
  const [chosen, setChosen] = useState<string[]>([]);
  const [wheelPick, setWheelPick] = useState('');
  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wheelMsg, setWheelMsg] = useState('');

  // Countries safe alternative
  const [countryIndex, setCountryIndex] = useState(0);
  const country = countryItems[countryIndex % countryItems.length]!;
  const [countrySeq, setCountrySeq] = useState<string[]>([]);
  const [countryMsg, setCountryMsg] = useState('');
  const countryLetters = useMemo(() => shuffled([...country.ar.replace(/\s/g, '')].map((c, i) => ({ c, key: `${i}-${c}` })), countryIndex + 7),
  [country, countryIndex]);

  // Picture and letter
  const [pictureIndex, setPictureIndex] = useState(0);
  const pictureWord = buildWords[pictureIndex % buildWords.length]!;
  const [pictureMsg, setPictureMsg] = useState('');
  const [pictureSolved, setPictureSolved] = useState(false);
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
          <small>{foundWords.includes(word.ar) ? '⭐' : dual('ابحث عنها أولًا', 'Erst finden')}</small>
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
      <FingerCanvas label={dual(`لوحة كتابة كلمة ${buildWord.ar}`, `Schreibfläche für ${buildWord.ar}`)} guide={buildMsg.includes('رائع') || buildMsg.includes('Sehr gut') ? buildWord.ar : ''} />
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setBuildSeq([]); setBuildMsg(''); }}>{dual('ابدأ من جديد', 'Noch einmal')}</button>
        <button type="button" className="button button--primary" onClick={() => { setBuildIndex((buildIndex + 1) % 30); setBuildSeq([]); setBuildMsg(''); }}>{dual('الكلمة التالية', 'Nächstes Wort')}</button>
      </div>
    </ActivityShell></div>}

    {show('guesser') && <div id="guesser" tabIndex={-1}><ActivityShell locale={locale} title={dual('مخمّن الكلمات', 'Wort-Rätsel')}
      objective={dual('خمّن الحروف ثم اكتب الكلمة', 'Errate die Buchstaben')}
      instruction={ar ? 'خمّن حروف الكلمة واكتشفها، ثم اكتبها. لديك 6 قلوب.' : 'Errate die Buchstaben, entdecke das Wort und schreibe es. Du hast 6 Herzen.'}>
      <p aria-live="polite">{'♥ '.repeat(hearts)}{'♡ '.repeat(6 - hearts)} · {dual('المحاولات المتبقية', 'Versuche übrig')}</p>
      <p><strong>{dual('تلميح', 'Tipp')}:</strong> <span lang="ar" dir="rtl">{guessWord.hintAr}</span> · <span lang="de" dir="ltr">{guessWord.hintDe}</span></p>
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
          <span aria-hidden="true">{game.emoji}</span> {ar ? `${game.animalAr} وحرف ${game.letterNameAr}` : `${game.animalDe} · ${game.letterNameDe}`}
        </button>)}
      </div>}
      <AnimatedCatchGame key={`${animal.letter}-${catchSeed}`} game={animal} ar={ar}
        onComplete={() => record(`legacy-animal-${animal.letter}`, true)} />
    </ActivityShell></div>}

    {show('heroes') && <div id="heroes" tabIndex={-1}><ActivityShell locale={locale} title={dual('أبطال الحروف', 'Buchstaben-Helden')}
      objective={dual('تحدي التسديد', 'Schuss-Challenge')}
      instruction={ar ? 'اختر حرفًا، ثم سدّد الكرة نحو المرمى الذي يحمل الشكل المطلوب. لديك 10 تسديدات.' : 'Wähle einen Buchstaben und schieße den Ball in das Tor mit der gesuchten Form. Du hast 10 Schüsse.'}>
      <label className="intro-field">{dual('اختر الحرف', 'Buchstaben wählen')}
        <select value={heroLetterId} onChange={(e) => { setHeroLetterId(Number(e.target.value)); setShot(0); setGoals(0); setHeroMsg(''); }}>
          {letters.map((letter) => <option key={letter.id} value={letter.id}>{letter.glyph} · {letter.nameAr} · {letter.nameDe}</option>)}
        </select>
      </label>
      <p aria-live="polite">{dual(`البطل ${heroLetters.find((h) => h.letter === heroLetter.glyph)?.heroName ?? ''} · التسديدة ${Math.min(shot + 1, 10)} من 10 · أهداف ${goals}`, `Held ${heroLetters.find((h) => h.letter === heroLetter.glyph)?.heroName ?? ''} · Schuss ${Math.min(shot + 1, 10)} von 10 · Tore ${goals}`)} ⚽ {heroMsg}</p>
      <p className="word-prompt" lang="ar" dir="rtl">{heroTargetForm}</p>
      <div className="heroes-arena" ref={heroesRef}>
      <span className="heroes-ball" data-testid="heroes-ball" aria-hidden="true"
        style={{ left: `${ballPos.x}%`, top: `${ballPos.y}%` }}>⚽</span>
      <div className="word-grid" role="group" aria-label={dual('مرامٍ تحمل أشكال الحروف', 'Tore mit Buchstabenformen')}>
        {heroGoals.map((goal) => <button key={goal.key} type="button" disabled={shot >= 10 || heroLocked}
          className={`word-card legacy-select${hitGoal === goal.key ? ' heroes-goal-hit' : ''}`}
          aria-label={`${dual('مرمى يحمل', 'Tor mit')} ${goal.form}`} onClick={(e) => {
            const arena = heroesRef.current?.getBoundingClientRect();
            const rect = e.currentTarget.getBoundingClientRect();
            if (arena) setBallPos({ x: ((rect.left + rect.width / 2 - arena.left) / arena.width) * 100,
              y: ((rect.top + rect.height / 2 - arena.top) / arena.height) * 100 });
            setHitGoal(goal.key); setHeroLocked(true);
            window.setTimeout(() => { setBallPos({ x: 50, y: 92 }); setHitGoal(null); setHeroLocked(false); }, 900);
            const nextShot = shot + 1;
            if (goal.correct) { setGoals(goals + 1); setHeroMsg(ar ? 'هدف! ⚽⭐' : 'Tor! ⚽⭐'); }
            else setHeroMsg(ar ? 'قريب! الشكل المطلوب في مرمى آخر.' : 'Knapp! Die Form ist in einem anderen Tor.');
            setShot(nextShot);
            if (nextShot === 10) record(`legacy-heroes-${heroLetter.glyph}`, goals + (goal.correct ? 1 : 0) >= 7);
          }}><span aria-hidden="true">🥅</span><strong lang="ar" dir="rtl">{goal.form}</strong></button>)}
      </div>
      </div>
      {shot >= 10 && <p><strong>{dual(`انتهت اللعبة: ${goals} أهداف من 10`, `Spiel beendet: ${goals} Tore von 10`)}</strong></p>}
      <button type="button" className="button button--quiet" onClick={() => { setShot(0); setGoals(0); setHeroMsg(''); }}>{dual('العب من جديد', 'Noch einmal spielen')}</button>
    </ActivityShell></div>}

    {show('picture-letter') && <div id="picture-letter" tabIndex={-1}><ActivityShell locale={locale} title={dual('لعبة الصورة والحرف', 'Bild-Buchstaben-Spiel')}
      objective={dual('أي حرف يناسب الصورة؟', 'Welcher Buchstabe passt?')}
      instruction={ar ? `شاهد الصورة واختر الحرف الذي تبدأ به الكلمة. الكلمة تعني ${pictureWord.de}.` : `Schau das Bild an und wähle den Anfangsbuchstaben. Das Wort bedeutet ${pictureWord.de}.`}>
      <p className="word-prompt" aria-hidden="true">{pictureWord.emoji}</p>
      <div className="choice-grid" role="group" aria-label={dual('اختر الحرف المناسب', 'Passenden Buchstaben wählen')}>
        {pictureOptions.map((glyph) => <button key={glyph} type="button" className="choice-button" aria-label={glyph}
          disabled={pictureSolved}
          onClick={() => {
            const ok = glyph === [...pictureWord.ar.replace(/[\u064B-\u0652]/g, '')][0];
            if (ok) setPictureSolved(true);
            setPictureMsg(ok ? (ar ? `رائع! «${pictureWord.ar}» تبدأ بحرف ${glyph}. ⭐` : `Sehr gut! „${pictureWord.ar}“ beginnt mit ${glyph}. ⭐`) : (ar ? 'جرّب حرفًا آخر.' : 'Versuche einen anderen Buchstaben.'));
            record(`legacy-picture-${pictureWord.ar}`, ok);
          }}><span className="choice-letter" lang="ar" dir="rtl">{glyph}</span></button>)}
      </div>
      <p aria-live="polite">{pictureMsg}</p>
      <button type="button" className="button button--quiet" onClick={() => { setPictureIndex(pictureIndex + 1); setPictureMsg(''); setPictureSolved(false); }}>{dual('صورة جديدة', 'Neues Bild')}</button>
    </ActivityShell></div>}

    {show('flags') && <div id="flags" tabIndex={-1}><ActivityShell locale={locale} title={dual('خمّن الدولة وكوّن اسمها', 'Land erraten und Namen bilden')}
      objective={dual('بديل نصي آمن للعبة الأعلام', 'Sichere Text-Alternative zum Flaggen-Spiel')}
      instruction={ar ? `عاصمة الدولة هي ${country.capitalAr}. رتّب الحروف لتكوين اسم الدولة، ثم اكتبه بإصبعك. صور الأعلام الأصلية تنتظر توثيق الترخيص.` : `Die Hauptstadt ist ${country.capitalDe}. Ordne die Buchstaben zum Ländernamen und schreibe ihn. Flaggenbilder warten auf die Rechteprüfung.`}>
      <p><strong>{countryIndex % countryItems.length + 1} / {countryItems.length}</strong> 🌍 · {dual(`العاصمة: ${country.capitalAr}`, `Hauptstadt: ${country.capitalDe}`)}</p>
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
                setCountryMsg(ok ? (ar ? `رائع، الدولة هي ${country.ar} (${country.de})! ⭐` : `Sehr gut, das Land ist ${country.ar} (${country.de})! ⭐`) : (ar ? 'راجع ترتيب الحروف من اليمين.' : 'Prüfe die Reihenfolge von rechts.'));
                record(`legacy-country-${country.ar}`, ok);
              }
            }}><span className="choice-letter" lang="ar" dir="rtl">{c}</span></button>;
        })}
      </div>
      <p aria-live="polite">{countryMsg}</p>
      <FingerCanvas label={dual(`لوحة كتابة اسم الدولة ${country.ar}`, `Schreibfläche für ${country.ar}`)} guide={countryMsg.includes('رائع') || countryMsg.includes('Sehr gut') ? country.ar : ''} />
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setCountrySeq([]); setCountryMsg(''); }}>{dual('ابدأ من جديد', 'Noch einmal')}</button>
        <button type="button" className="button button--primary" onClick={() => { setCountryIndex(countryIndex + 1); setCountrySeq([]); setCountryMsg(''); }}>{dual('الدولة التالية', 'Nächstes Land')}</button>
      </div>
    </ActivityShell></div>}

    {show('name-wheel') && <div id="name-wheel" tabIndex={-1}><ActivityShell locale={locale} title={dual('عجلة الأسماء', 'Namensrad')}
      objective={dual('من عليه الدور؟ · للمعلم', 'Wer ist dran? · Für Lehrkräfte')}
      instruction={ar ? 'اكتب أسماء طلاب الفصل، لف العجلة، ودعها تختار صاحب الدور. الأسماء مؤقتة لهذه الحصة فقط ولا تُحفظ ولا تُرسل.' : 'Schreibe die Namen der Klasse auf und lass das Glücksrad entscheiden. Die Namen werden nicht gespeichert.'}>
      <label className="intro-field">{dual('أسماء الطلاب، كل اسم في سطر', 'Namen der Kinder, je ein Name pro Zeile')}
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
