import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { levels } from '../data/content';
import { letters } from '../data/letters';
import { audioWords, wordChoices, wordPool, type Word } from '../data/words';
import {
  adventureSteps, findChoices, findCount, games, memoryDeck, seededShuffle, sentencePool,
} from '../data/games';
import { ActivityShell, ChoiceActivity, optionCount, useProgress } from '../learning/engine';
import { createProtectedAudio } from '../security/media';

// Games World: six genuinely playable games reusing the Learning Engine,
// verified letters/words and the original example-word recordings (each
// recording pronounces the example word — labelled honestly, never as the
// letter name/sound). Progress is local-only; no accounts, ads, leaderboards
// or tracking. Feedback is encouraging; the Explore timer is optional and
// counts up without failing the child.
export function GamesPage() {
  const { locale, level, setLevel } = useApp();
  const ar = locale === 'ar';
  const { progress, record } = useProgress();
  const [rounds, setRounds] = useState({ find: 0, puzzle: 0, listen: 0, adventure: 0, sentence: 0 });
  const bump = (k: keyof typeof rounds) => setRounds((r) => ({ ...r, [k]: r[k] + 1 }));
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playToken = useRef(0);
  useEffect(() => () => { playToken.current++; audioRef.current?.pause(); }, []);

  const count = optionCount(level);
  const pool = useMemo(() => wordPool(level), [level]);
  const playedTypes = new Set(progress.completed.filter((c) => c.startsWith('games-')).map((c) => c.split('-')[1])).size;

  async function play(word: Word) {
    if (!word.audio) return;
    const token = ++playToken.current;
    setAudioError(false);
    try {
      const mod = await word.audio();
      if (token !== playToken.current) return;
      audioRef.current?.pause();
      const audio = createProtectedAudio(mod.default);
      audioRef.current = audio;
      await audio.play();
    } catch { setAudioError(true); }
  }
  const playBtn = (word: Word) => word.audio ? (
    <button type="button" className="button button--secondary" onClick={() => void play(word)}
      aria-label={`${ar ? 'اسمع الكلمة' : 'Wort hören'} · ${word.ar}`}>🔊 {ar ? 'اسمع الكلمة' : 'Wort hören'}</button>
  ) : <small className="hint">{ar ? 'لا يوجد تسجيل موثق لهذه الكلمة بعد.' : 'Für dieses Wort gibt es noch keine geprüfte Aufnahme.'}</small>;
  const nextBtn = (game: keyof typeof rounds, label?: string) => (
    <button type="button" className="button button--quiet" onClick={() => bump(game)}>
      {label ?? (ar ? 'جولة جديدة ←' : 'Neue Runde →')}</button>
  );
  const feedback = (status: 'idle' | 'correct' | 'retry', okText: string) => (
    <div className="activity__feedback" aria-live="polite">
      {status === 'correct' && <strong>{okText} ⭐</strong>}
      {status === 'retry' && <strong>{ar ? 'محاولة جميلة! جرّب مرة أخرى.' : 'Schöner Versuch! Probier es noch einmal.'}</strong>}
    </div>
  );

  // A — Find the Letter
  const round = rounds.find;
  const findTarget = letters[(round * 7 + 1) % letters.length]!;
  const findGrid = useMemo(() => findChoices(findTarget, findCount(level), round), [findTarget, level, round]);
  const [findStatus, setFindStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [findPicked, setFindPicked] = useState<number | null>(null);
  const [timerOn, setTimerOn] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => { setFindStatus('idle'); setFindPicked(null); setElapsed(0); }, [round, level]);
  useEffect(() => {
    if (!timerOn || findStatus === 'correct') return;
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [timerOn, findStatus, round]);

  // B — Word Puzzle
  const puzzleTarget = pool.filter((w) => [...w.ar].length >= 3)[(rounds.puzzle * 5 + 11) % pool.filter((w) => [...w.ar].length >= 3).length]!;
  const puzzleLetters = useMemo(
    () => seededShuffle([...puzzleTarget.ar].map((c, i) => ({ c, key: `${i}-${c}` })), rounds.puzzle + 3),
    [puzzleTarget, rounds.puzzle],
  );
  const [built, setBuilt] = useState<string[]>([]);
  const [puzzleStatus, setPuzzleStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [puzzleHint, setPuzzleHint] = useState(false);
  useEffect(() => { setBuilt([]); setPuzzleStatus('idle'); setPuzzleHint(false); }, [rounds.puzzle, level]);

  // C — Memory Match
  const [memorySeed, setMemorySeed] = useState(0);
  const deck = useMemo(() => memoryDeck(level, memorySeed), [level, memorySeed]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const memoryDone = matched.length === deck.length / 2 && deck.length > 0;
  const flipTimer = useRef<number | null>(null);
  useEffect(() => { setFlipped([]); setMatched([]); setMoves(0);
    return () => { if (flipTimer.current) window.clearTimeout(flipTimer.current); };
  }, [level, memorySeed]);
  function flip(key: string, pairId: string) {
    if (flipped.includes(key) || matched.includes(pairId) || flipped.length >= 2) return;
    const next = [...flipped, key];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.key === next[0])!;
      if (first.pairId === pairId) {
        const done = [...matched, pairId];
        setMatched(done); setFlipped([]);
        record(`games-memory-${pairId}-${level}`, true);
        if (done.length === deck.length / 2) record(`games-memory-complete-${level}-${memorySeed}`, true);
      } else {
        record(`games-memory-${pairId}-${level}`, false);
        flipTimer.current = window.setTimeout(() => setFlipped([]), 900);
      }
    }
  }

  // D — Listen and Catch
  const listenPool = audioWords.filter((w) => pool.includes(w));
  const listenTarget = listenPool[(rounds.listen * 5 + 3) % listenPool.length]!;

  // E — Letter Adventure
  const steps = useMemo(() => adventureSteps(rounds.adventure), [rounds.adventure]);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepStatus, setStepStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  useEffect(() => { setStepIndex(0); setStepStatus('idle'); }, [rounds.adventure, level]);
  const step = steps[Math.min(stepIndex, steps.length - 1)]!;
  const adventureDone = stepIndex >= steps.length;
  const stepChoices = useMemo(() => {
    if (step.kind === 'letter' || step.kind === 'first-letter') {
      return findChoices(step.letter, count, rounds.adventure + stepIndex).map((l) => ({
        id: String(l.id), ariaLabel: `${l.glyph} ${ar ? l.nameAr : l.nameDe}`,
        label: <span className="choice-letter" lang="ar" dir="rtl">{l.glyph}</span>,
      }));
    }
    return wordChoices(step.word, count, pool.filter((w) => w.audio)).map((w) => ({
      id: w.id,
      ariaLabel: step.kind === 'word-image' ? `${w.ar} ${w.de}` : step.kind === 'meaning' ? w.de : w.ar,
      label: step.kind === 'word-image'
        ? <span className="choice-emoji" aria-hidden="true">{w.emoji}</span>
        : <span className={step.kind === 'listen-word' ? 'choice-word' : undefined}
            lang={step.kind === 'listen-word' ? 'ar' : 'de'} dir={step.kind === 'listen-word' ? 'rtl' : 'ltr'}>
            {step.kind === 'listen-word' ? w.ar : w.de}</span>,
    }));
  }, [step, count, rounds.adventure, stepIndex, ar, pool]);
  const stepAnswer = step.kind === 'letter' || step.kind === 'first-letter' ? String(step.letter.id) : step.word.id;
  const stepPrompt = {
    'letter': ar ? `ابحث عن حرف «${step.letter.glyph}» (${step.letter.nameAr}).` : `Finde den Buchstaben „${step.letter.glyph}“ (${step.letter.nameDe}).`,
    'word-image': ar ? `اختر صورة كلمة «${step.word.ar}».` : `Wähle das Bild zum Wort „${step.word.ar}“ (${step.word.de}).`,
    'listen-word': ar ? 'استمع إلى الكلمة واخترها مكتوبة.' : 'Höre das Wort und wähle es geschrieben.',
    'meaning': ar ? `ما معنى «${step.word.ar}» بالألمانية؟` : `Was bedeutet „${step.word.ar}“ auf Deutsch?`,
    'first-letter': ar ? `بأي حرف تبدأ كلمة «${step.word.ar}»؟` : `Mit welchem Buchstaben beginnt „${step.word.ar}“ (${step.word.de})?`,
  }[step.kind];

  // F — Build the Sentence
  const sentenceTarget = sentencePool(level)[rounds.sentence % sentencePool(level).length]!;
  const sentenceTokens = useMemo(
    () => seededShuffle(sentenceTarget.tokens.map((t, i) => ({ t, key: `${i}-${t}` })), rounds.sentence + 9),
    [sentenceTarget, rounds.sentence],
  );
  const [sentenceBuilt, setSentenceBuilt] = useState<string[]>([]);
  const [sentenceStatus, setSentenceStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  useEffect(() => { setSentenceBuilt([]); setSentenceStatus('idle'); }, [rounds.sentence, level]);

  return <article className="letters-page">
    <Link className="back-link" to="/#worlds">{ar ? '→' : '←'} {ar ? 'عودة إلى خريطة العوالم' : 'Zurück zur Weltenkarte'}</Link>
    <header className="letters-hero">
      <div><p className="eyebrow">{ar ? 'المرحلة 2.5 · ألعاب تفاعلية' : 'Phase 2.5 · Interaktive Spiele'}</p>
        <h1>{ar ? 'مدينة الألعاب' : 'Spielestadt'}</h1>
        <p>{ar
          ? 'ست ألعاب عربية حقيقية: ابحث ورتّب وطابق واستمع وغامر وكوّن جملًا. بلا ضغط وقت وبلا ترتيب عام — المحاولة الجميلة تُحتسب دائمًا. الألمانية تساعدك، والعربية هي وجهتك.'
          : 'Sechs echte arabische Spiele: finden, ordnen, zuordnen, hören, Abenteuer und Sätze bauen. Ohne Zeitdruck und ohne Rangliste – jeder schöne Versuch zählt. Deutsch hilft dir, Arabisch ist dein Ziel.'}</p>
        <p className="hint">{ar
          ? 'التسجيلات الأصلية تنطق كلمة المثال نفسها، وهي مُسمّاة كذلك دائمًا.'
          : 'Die Originalaufnahmen sprechen das Beispielwort selbst und sind immer so benannt.'}</p></div>
      <div className="progress-card" aria-live="polite">
        <strong>{playedTypes} / 6</strong>
        <span>{ar ? 'ألعاب أنجزتها' : 'Spiele geschafft'}</span>
        <progress max={6} value={playedTypes} aria-label={ar ? 'تقدم الألعاب' : 'Spielefortschritt'} />
        <small>{ar ? `إجابات صحيحة: ${progress.correct} · محاولات: ${progress.attempts}` : `Richtige Antworten: ${progress.correct} · Versuche: ${progress.attempts}`}</small>
      </div>
    </header>

    <p><Link className="button button--primary" to="/worlds/games-city">{ar ? '🎈 مدينة الألعاب: التمساح والبطة والثعلب وأبطال الحروف · Spielestadt' : '🎈 Spielestadt: Krokodil, Ente, Fuchs und Buchstaben-Helden · مدينة الألعاب'}</Link></p>
    <div className="level-switch" role="group" aria-label={ar ? 'اختر مستوى التعلم' : 'Lernweg wählen'}>
      {levels.map((l) => <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
        {l.name[locale]}<small>{l.age[locale]}</small></button>)}
    </div>
    {audioError && <p role="alert">{ar ? 'تعذر تشغيل الصوت الآن، جرّب مرة أخرى.' : 'Der Klang konnte nicht abgespielt werden, versuch es noch einmal.'}</p>}

    <section className="activity" aria-labelledby="games-menu-title">
      <p className="eyebrow">{ar ? 'اختر لعبتك' : 'Wähle dein Spiel'}</p>
      <h2 id="games-menu-title">{ar ? 'ست ألعاب بانتظارك' : 'Sechs Spiele warten auf dich'}</h2>
      <div className="word-grid">
        {games.map((g) => <div key={g.id} className="word-card game-card">
          <span className="game-card__glyph" lang="ar" dir="rtl" aria-hidden="true">{g.glyph}</span>
          <strong lang="ar" dir="rtl">{g.title.ar}</strong>
          <span lang="de" dir="ltr">{g.title.de}</span>
          <small>{g.description[locale]}</small>
          <small>{ar ? 'الهدف: ' : 'Ziel: '}{g.objective[locale]} · {g.difficulty[locale]}</small>
          <a className="button button--primary" href={`#game-${g.id}`}>{ar ? 'ابدأ اللعب' : 'Spiel starten'}</a>
        </div>)}
      </div>
    </section>

    <div id="game-find">
    <ActivityShell locale={locale}
      title={ar ? 'ابحث عن الحرف' : 'Finde den Buchstaben'}
      objective={ar ? 'هدف اللعبة: التعرف إلى الحروف' : 'Ziel: Buchstaben erkennen'}
      instruction={ar
        ? `ابحث عن حرف «${findTarget.glyph}» واسمه «${findTarget.nameAr}» واضغطه.`
        : `Finde den Buchstaben „${findTarget.glyph}“ (${findTarget.nameDe}) und tippe ihn an.`}>
      <p className="word-prompt" lang="ar" dir="rtl">{findTarget.glyph}</p>
      {level === 'explore' && <label className="timer-toggle">
        <input type="checkbox" checked={timerOn} onChange={(e) => setTimerOn(e.target.checked)} />
        {ar ? `مؤقّت اختياري بلا ضغط${timerOn ? `: ${elapsed} ثانية` : ''}` : `Optionaler Timer ohne Druck${timerOn ? `: ${elapsed} Sekunden` : ''}`}
      </label>}
      <div className="choice-grid" role="group" aria-label={ar ? 'حروف للبحث' : 'Buchstaben zum Suchen'}>
        {findGrid.map((l) => <button key={l.id} type="button" className="choice-button"
          aria-label={`${l.glyph} ${ar ? l.nameAr : l.nameDe}`}
          data-state={findPicked === l.id ? (l.id === findTarget.id ? 'correct' : 'retry') : undefined}
          onClick={() => {
            if (findStatus === 'correct') return;
            const ok = l.id === findTarget.id;
            setFindPicked(l.id); setFindStatus(ok ? 'correct' : 'retry');
            record(`games-find-${findTarget.id}-${level}`, ok);
          }}><span className="choice-letter" lang="ar" dir="rtl">{l.glyph}</span></button>)}
      </div>
      {feedback(findStatus, ar ? `أحسنت! وجدت حرف «${findTarget.glyph}»` : `Sehr gut! Du hast „${findTarget.glyph}“ gefunden`)}
      {nextBtn('find')}
    </ActivityShell>
    </div>

    <div id="game-puzzle">
    <ActivityShell locale={locale}
      title={ar ? 'لغز الكلمات' : 'Worträtsel'}
      objective={ar ? 'هدف اللعبة: بناء الكلمة من حروفها' : 'Ziel: Wort aus Buchstaben bauen'}
      instruction={ar
        ? `رتّب الحروف من اليمين لتكوين كلمة تعني ${puzzleTarget.de}.${level === 'discover' ? ` الكلمة هي «${puzzleTarget.ar}».` : ''}`
        : `Ordne die Buchstaben von rechts zu dem Wort für ${puzzleTarget.de}.${level === 'discover' ? ` Das Wort ist „${puzzleTarget.ar}“.` : ''}`}>
      <p className="word-prompt" aria-hidden="true">{puzzleTarget.emoji}</p>
      <div className="build-slots" lang="ar" dir="rtl" aria-live="polite"
        aria-label={ar ? `الكلمة المبنية: ${built.join('') || 'فارغة'}` : `Gebautes Wort: ${built.join('') || 'leer'}`}>
        {[...puzzleTarget.ar].map((_, i) => <span key={i}>{built[i] ?? 'ـ'}</span>)}
      </div>
      <div className="choice-grid" role="group" aria-label={ar ? 'حروف اللغز' : 'Buchstaben des Rätsels'}>
        {puzzleLetters.map(({ c, key }, i) => {
          const used = puzzleLetters.slice(0, i + 1).filter((x) => x.c === c).length <= built.filter((b) => b === c).length;
          return <button key={key} type="button" className="choice-button" disabled={used || puzzleStatus === 'correct'}
            aria-label={c} onClick={() => {
              const next = [...built, c]; setBuilt(next);
              if (next.length === [...puzzleTarget.ar].length) {
                const ok = next.join('') === puzzleTarget.ar;
                setPuzzleStatus(ok ? 'correct' : 'retry');
                record(`games-puzzle-${puzzleTarget.id}-${level}`, ok);
              }
            }}><span className="choice-letter" lang="ar" dir="rtl">{c}</span></button>;
        })}
      </div>
      {feedback(puzzleStatus, ar ? `رائع، حللت اللغز: «${puzzleTarget.ar}»` : `Sehr gut, Rätsel gelöst: „${puzzleTarget.ar}“`)}
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setBuilt([]); setPuzzleStatus('idle'); }}>
          {ar ? 'ابدأ من جديد' : 'Noch einmal beginnen'}</button>
        <button type="button" className="button button--quiet" onClick={() => setPuzzleHint(true)}>
          {ar ? 'أحتاج تلميحًا' : 'Ich brauche einen Tipp'}</button>
        {playBtn(puzzleTarget)}
        {nextBtn('puzzle')}
      </div>
      {puzzleHint && <p className="hint">{ar
        ? `تبدأ الكلمة بحرف «${[...puzzleTarget.ar][0]}» وهي «${puzzleTarget.ar}».`
        : `Das Wort beginnt mit „${[...puzzleTarget.ar][0]}“ und heißt „${puzzleTarget.ar}“.`}</p>}
    </ActivityShell>
    </div>

    <div id="game-memory">
    <ActivityShell locale={locale}
      title={ar ? 'لعبة الذاكرة' : 'Memory'}
      objective={ar ? 'هدف اللعبة: ربط الكلمة بصورتها' : 'Ziel: Wort und Bild verbinden'}
      instruction={ar
        ? 'اقلب بطاقتين في كل مرة وطابق الكلمة العربية مع صورتها.'
        : 'Drehe je zwei Karten um und ordne das arabische Wort seinem Bild zu.'}>
      <p aria-live="polite">{ar
        ? `أزواج وجدتها: ${matched.length} / ${deck.length / 2} · محاولات: ${moves}`
        : `Gefundene Paare: ${matched.length} / ${deck.length / 2} · Versuche: ${moves}`}</p>
      <div className="memory-grid" role="group" aria-label={ar ? 'بطاقات الذاكرة' : 'Memory-Karten'}>
        {deck.map((card) => {
          const open = flipped.includes(card.key) || matched.includes(card.pairId);
          return <button key={card.key} type="button" className="memory-card"
            data-open={open} data-matched={matched.includes(card.pairId)}
            aria-label={open
              ? (card.kind === 'word' ? `${card.word.ar} ${card.word.de}` : `${card.word.de} ${card.word.ar}`)
              : (ar ? 'بطاقة مقلوبة' : 'Verdeckte Karte')}
            aria-pressed={open}
            onClick={() => flip(card.key, card.pairId)}>
            {open
              ? (card.kind === 'word'
                ? <span className="choice-word" lang="ar" dir="rtl">{card.word.ar}</span>
                : <span className="choice-emoji" aria-hidden="true">{card.word.emoji}</span>)
              : <span aria-hidden="true">★</span>}
          </button>;
        })}
      </div>
      <div className="activity__feedback" aria-live="polite">
        {memoryDone && <strong>{ar ? `رائع، وجدت كل الأزواج في ${moves} محاولة! ⭐` : `Sehr gut, alle Paare in ${moves} Versuchen gefunden! ⭐`}</strong>}
      </div>
      <button type="button" className="button button--quiet" onClick={() => setMemorySeed(memorySeed + 1)}>
        {ar ? 'العب من جديد' : 'Noch einmal spielen'}</button>
    </ActivityShell>
    </div>

    <div id="game-listen">
    <ActivityShell locale={locale}
      title={ar ? 'اسمع واختار' : 'Hören und fangen'}
      objective={ar ? 'هدف اللعبة: التعرف إلى الكلمة بصوتها' : 'Ziel: Wort am Klang erkennen'}
      instruction={ar
        ? 'استمع إلى التسجيل الأصلي — إنه ينطق كلمة المثال نفسها — ثم اختر الكلمة الصحيحة.'
        : 'Höre die Originalaufnahme – sie spricht das Beispielwort selbst – und wähle das richtige Wort.'}>
      {playBtn(listenTarget)}
      <ChoiceActivity key={`listen-${rounds.listen}-${level}`} locale={locale} answerId={listenTarget.id}
        hint={ar ? `الكلمة تعني ${listenTarget.de}.` : `Das Wort bedeutet ${listenTarget.de}.`}
        onResult={(c) => record(`games-listen-${listenTarget.id}-${level}`, c)}
        choices={wordChoices(listenTarget, count, listenPool).map((w) => ({
          id: w.id,
          ariaLabel: level === 'discover' ? `${w.ar} ${w.de}` : w.ar,
          label: level === 'discover'
            ? <span className="choice-emoji" aria-hidden="true">{w.emoji}</span>
            : <span className="choice-word" lang="ar" dir="rtl">{w.ar}</span>,
        }))} />
      {nextBtn('listen')}
    </ActivityShell>
    </div>

    <div id="game-adventure">
    <ActivityShell locale={locale}
      title={ar ? 'مغامرة الحروف' : 'Buchstaben-Abenteuer'}
      objective={ar ? 'هدف اللعبة: رحلة من خمس محطات' : 'Ziel: Reise mit fünf Stationen'}
      instruction={adventureDone
        ? (ar ? 'أنهيت المغامرة كلها!' : 'Du hast das ganze Abenteuer geschafft!')
        : stepPrompt}>
      <ol className="adventure-map" aria-label={ar ? 'خريطة المغامرة' : 'Abenteuerkarte'}>
        {steps.map((s, i) => <li key={i} data-state={i < stepIndex ? 'done' : i === stepIndex ? 'current' : 'locked'}
          aria-current={i === stepIndex ? 'step' : undefined}>
          <span aria-hidden="true">{i < stepIndex ? '★' : i + 1}</span>
          <small>{ar ? `محطة ${i + 1}` : `Station ${i + 1}`}</small>
        </li>)}
      </ol>
      {!adventureDone && <>
        {(step.kind === 'listen-word' || step.kind === 'meaning') && playBtn(step.word)}
        <ChoiceActivity key={`adv-${rounds.adventure}-${stepIndex}-${level}`} locale={locale} answerId={stepAnswer}
          hint={ar ? `الكلمة «${step.word.ar}» تعني ${step.word.de}.` : `„${step.word.ar}“ bedeutet ${step.word.de}.`}
          onResult={(c) => {
            record(`games-adventure-${step.kind}-${level}`, c);
            setStepStatus(c ? 'correct' : 'retry');
          }}
          choices={stepChoices} />
        {stepStatus === 'correct' && <button type="button" className="button button--primary"
          onClick={() => { setStepIndex(stepIndex + 1); setStepStatus('idle'); }}>
          {stepIndex === steps.length - 1
            ? (ar ? 'أنهِ المغامرة 🏆' : 'Abenteuer beenden 🏆')
            : (ar ? 'المحطة التالية ←' : 'Nächste Station →')}</button>}
      </>}
      {adventureDone && <div className="activity__feedback" aria-live="polite">
        <strong>{ar ? 'مبروك يا بطل! أكملت محطات المغامرة الخمس ⭐⭐⭐' : 'Glückwunsch! Du hast alle fünf Stationen geschafft ⭐⭐⭐'}</strong>
      </div>}
      {nextBtn('adventure', ar ? 'مغامرة جديدة ←' : 'Neues Abenteuer →')}
    </ActivityShell>
    </div>

    <div id="game-sentence">
    <ActivityShell locale={locale}
      title={ar ? 'كوّن الجملة' : 'Satz bauen'}
      objective={ar ? 'هدف اللعبة: ترتيب الجملة العربية' : 'Ziel: Arabischen Satz ordnen'}
      instruction={ar
        ? `رتّب الكلمات من اليمين لتكوين جملة تعني: ${sentenceTarget.de}`
        : `Ordne die Wörter von rechts zu dem Satz: ${sentenceTarget.de}`}>
      <p className="word-prompt" aria-hidden="true">{sentenceTarget.emoji}</p>
      <p lang="de" dir="ltr">{sentenceTarget.de}</p>
      <div className="build-slots build-slots--sentence" lang="ar" dir="rtl" aria-live="polite"
        aria-label={ar ? `الجملة المبنية: ${sentenceBuilt.join(' ') || 'فارغة'}` : `Gebauter Satz: ${sentenceBuilt.join(' ') || 'leer'}`}>
        {sentenceTarget.tokens.map((_, i) => <span key={i}>{sentenceBuilt[i] ?? '…'}</span>)}
      </div>
      <div className="choice-grid" role="group" aria-label={ar ? 'كلمات الجملة' : 'Wörter des Satzes'}>
        {sentenceTokens.map(({ t, key }, i) => {
          const used = sentenceTokens.slice(0, i + 1).filter((x) => x.t === t).length <= sentenceBuilt.filter((b) => b === t).length;
          return <button key={key} type="button" className="choice-button choice-button--word"
            disabled={used || sentenceStatus === 'correct'} aria-label={t}
            onClick={() => {
              const next = [...sentenceBuilt, t]; setSentenceBuilt(next);
              if (next.length === sentenceTarget.tokens.length) {
                const ok = next.join(' ') === sentenceTarget.tokens.join(' ');
                setSentenceStatus(ok ? 'correct' : 'retry');
                record(`games-sentence-${sentenceTarget.id}-${level}`, ok);
              }
            }}><span className="choice-word" lang="ar" dir="rtl">{t}</span></button>;
        })}
      </div>
      {feedback(sentenceStatus, ar ? `رائع، كوّنت الجملة: «${sentenceTarget.tokens.join(' ')}»` : `Sehr gut, dein Satz: „${sentenceTarget.tokens.join(' ')}“`)}
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setSentenceBuilt([]); setSentenceStatus('idle'); }}>
          {ar ? 'ابدأ من جديد' : 'Noch einmal beginnen'}</button>
        {nextBtn('sentence')}
      </div>
    </ActivityShell>
    </div>
  </article>;
}
