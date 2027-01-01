import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { LegacyAudioButton } from '../components/LegacyAudioButton';
import { countLetter, stories, type Story } from '../data/stories';
import { useProgress } from '../learning/engine';

const variants: Record<string, string[]> = { 'ا': ['ا', 'أ', 'إ', 'آ'], 'ي': ['ي', 'ى'] };

function HighlightedLine({ line, letter }: { line: string; letter: string }) {
  const set = new Set(variants[letter] ?? [letter]);
  return (
    <p className="story-line" lang="ar" dir="rtl">
      {[...line].map((ch, i) => set.has(ch)
        ? <mark key={i} className="story-letter">{ch}</mark>
        : <span key={i}>{ch}</span>)}
    </p>
  );
}

export function StoriesPage() {
  const { locale } = useApp();
  const ar = locale === 'ar';
  const { progress, discover, record } = useProgress();
  const [selected, setSelected] = useState<Story>(stories[0]!);
  const [guess, setGuess] = useState('');
  const [guessState, setGuessState] = useState<'idle' | 'correct' | 'retry' | 'empty'>('idle');
  const read = progress.discovered.filter((d) => d.startsWith('story-')).length;
  const expected = useMemo(() => countLetter(selected), [selected]);

  function select(story: Story) {
    setSelected(story);
    setGuess('');
    setGuessState('idle');
    discover(`story-${story.id}`);
  }
  function checkGuess() {
    const value = Number(guess);
    if (!Number.isFinite(value) || guess.trim() === '') { setGuessState('empty'); return; }
    if (guessState === 'correct') return;
    const correct = value === expected;
    setGuessState(correct ? 'correct' : 'retry');
    record(`stories-count-${selected.id}`, correct);
  }

  return (
    <article className="letters-page">
      <Link className="back-link" to="/#worlds">{ar ? '→' : '←'} {ar ? 'عودة إلى خريطة العوالم' : 'Zurück zur Weltenkarte'}</Link>
      <header className="letters-hero">
        <div>
          <p className="eyebrow">{ar ? 'حِكَايَاتُ الْحُرُوف · BUCHSTABENGESCHICHTEN' : 'حِكَايَاتُ الْحُرُوف · Buchstabengeschichten'}</p>
          <h1>{ar ? 'كل حرف له حكايته! 📖' : 'Jeder Buchstabe hat seine Geschichte! 📖'}</h1>
          <p>{ar
            ? 'اختاري حرفًا واقرئي قصته. ابحثي عن الحرف الملوّن داخل الكلمات، وعدّي كم مرة تكرر.'
            : 'Jeder Buchstabe hat seine Geschichte! Wähle einen Buchstaben, lies die vokalisierte Geschichte und zähle den farbigen Buchstaben.'}</p>
          <p className="hint">{ar
            ? 'النصوص الثمانية والعشرون وتسجيلاتها الأصلية مسترجعة من موقع «حروفي» الأصلي.'
            : 'Die 28 Texte und ihre Originalaufnahmen stammen aus dem Original „حروفي“.'}</p>
        </div>
        <div className="progress-card" aria-live="polite">
          <strong>{read} / 28</strong>
          <span>{ar ? 'قصة فتحتها' : 'Geschichten geöffnet'}</span>
          <progress max={28} value={read} aria-label={ar ? 'تقدم القصص' : 'Geschichtenfortschritt'} />
        </div>
      </header>

      <section aria-labelledby="stories-title">
        <h2 id="stories-title">{ar ? 'اختر حرفًا · Wähle einen Buchstaben' : 'Wähle einen Buchstaben · اختر حرفًا'}</h2>
        <div className="letter-grid">
          {stories.map((story) => (
            <button key={story.id} type="button" className="letter-card"
              aria-pressed={selected.id === story.id}
              data-discovered={progress.discovered.includes(`story-${story.id}`)}
              onClick={() => select(story)}>
              <span lang="ar" dir="rtl">{story.letter}</span>
              <small>{ar ? 'قصة' : 'Geschichte'} {story.id}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="activity story-reader" aria-labelledby="story-title">
        <p className="eyebrow">{ar ? 'قِصَّةُ الْحَرْفِ · DIE GESCHICHTE' : 'قِصَّةُ الْحَرْفِ · Die Geschichte'}</p>
        <h2 id="story-title" lang="ar" dir="rtl">{selected.title}</h2>
        <LegacyAudioButton
          audioPath={selected.audioPath}
          text={selected.lines.join(' ')}
          lang="ar"
          label={ar ? 'استمع إلى القصة' : 'Geschichte hören'}
          fallbackLabel={ar ? 'صوت الجهاز مؤقتًا عند تعذر التسجيل الأصلي' : 'Gerätestimme, falls die Originalaufnahme nicht spielt'}
        />
        <div className="story-text">
          {selected.lines.map((line, i) => <HighlightedLine key={i} line={line} letter={selected.letter} />)}
        </div>
        <div className="story-count">
          <label htmlFor="story-count-input">
            {ar
              ? `ابحث عن حرف «${selected.letter}» في القصة. كم مرة ظهر؟ خمّن واكتب العدد:`
              : `Suche den Buchstaben „${selected.letter}“ in der Geschichte. Wie oft kommt er vor?`}
          </label>
          <div className="sound-row">
            <input id="story-count-input" className="count-input" inputMode="numeric" pattern="[0-9]*"
              value={guess} onChange={(e) => setGuess(e.target.value.replace(/[^0-9]/g, ''))} />
            <button type="button" className="button button--primary" onClick={checkGuess}>
              {ar ? 'تحقق' : 'Prüfen'}
            </button>
          </div>
          <div className="activity__feedback" aria-live="polite">
            {guessState === 'correct' && <strong>{ar ? `رائع، أحسنت! ⭐ ظهر الحرف ${expected} مرة.` : `Sehr gut! ⭐ Der Buchstabe kommt ${expected}-mal vor.`}</strong>}
            {guessState === 'empty' && <strong>{ar ? 'اكتب عددًا أولًا، كم مرة ظهر الحرف؟' : 'Schreibe zuerst eine Zahl: Wie oft kommt der Buchstabe vor?'}</strong>}
            {guessState === 'retry' && <strong>{ar ? 'محاولة جميلة! عدّ الحروف الملوّنة مرة أخرى ببطء.' : 'Schöner Versuch! Zähle die farbigen Buchstaben noch einmal langsam.'}</strong>}
          </div>
        </div>
      </section>
    </article>
  );
}
