import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { levels } from '../data/content';
import { audioWords, categories, missingLetter, wordChoices, wordPool, words, type Word, type WordCategory } from '../data/words';
import { ActivityShell, ChoiceActivity, optionCount, useProgress } from '../learning/engine';
import { createProtectedAudio } from '../security/media';

export function WordsPage() {
  const { locale, level, setLevel } = useApp();
  const ar = locale === 'ar';
  const { progress, discover, record } = useProgress();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playToken = useRef(0);
  useEffect(() => () => { playToken.current++; audioRef.current?.pause(); }, []);
  const [playing, setPlaying] = useState<string | null>(null);
  const [audioError, setAudioError] = useState(false);
  const [category, setCategory] = useState<WordCategory | 'all'>('all');
  const [round, setRound] = useState(0);
  const [built, setBuilt] = useState<string[]>([]);
  const [buildStatus, setBuildStatus] = useState<'idle' | 'correct' | 'retry'>('idle');

  const pool = useMemo(() => wordPool(level), [level]);
  const count = optionCount(level);
  const pick = (list: Word[], salt: number) => list[(round * 5 + salt) % list.length]!;
  const imageTarget = pick(pool, 1);
  const meaningTarget = pick(pool, 7);
  const listenTarget = pick(audioWords.filter((w) => pool.includes(w)), 3);
  const buildTarget = pick(pool.filter((w) => [...w.ar].length >= 3), 11);
  const missingTarget = pick(pool, 13);
  const contextTarget = pick(pool, 17);
  const discovered = progress.discovered.filter((d) => d.startsWith('word-')).length;
  const completed = progress.completed.filter((c) => c.startsWith('words-')).length;
  const visible = category === 'all' ? words : words.filter((w) => w.category === category);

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
      setPlaying(word.id);
      audio.onended = () => setPlaying(null);
      await audio.play();
      discover(`word-${word.id}`);
    } catch { setPlaying(null); setAudioError(true); }
  }
  const playBtn = (word: Word, label?: string) => word.audio ? (
    <button type="button" className="button button--secondary" onClick={() => void play(word)}
      aria-label={`${label ?? (ar ? 'اسمع الكلمة' : 'Wort hören')} · ${word.ar}`}>
      {playing === word.id ? '♪ …' : '🔊'} {label ?? (ar ? 'اسمع الكلمة' : 'Wort hören')}
    </button>
  ) : <small className="hint">{ar ? 'لا يوجد تسجيل موثق لهذه الكلمة بعد.' : 'Für dieses Wort gibt es noch keine geprüfte Aufnahme.'}</small>;
  const nextBtn = (fn: () => void) => (
    <button type="button" className="button button--quiet" onClick={fn}>{ar ? 'التالي ←' : 'Weiter →'}</button>
  );
  const wordChoice = (w: Word, kind: 'emoji' | 'de' | 'ar') => ({
    id: w.id,
    ariaLabel: kind === 'emoji' ? `${w.ar} ${w.de}` : kind === 'de' ? w.de : w.ar,
    label: kind === 'emoji'
      ? <span className="choice-emoji" aria-hidden="true">{w.emoji}</span>
      : <span className={kind === 'ar' ? 'choice-word' : undefined} lang={kind === 'ar' ? 'ar' : 'de'} dir={kind === 'ar' ? 'rtl' : 'ltr'}>{kind === 'ar' ? w.ar : w.de}</span>,
  });

  const buildLetters = useMemo(() => {
    const chars = [...buildTarget.ar].map((c, i) => ({ c, key: `${i}-${c}` }));
    return [...chars].sort((a, b) => (a.key.charCodeAt(2) * 7) % 11 - (b.key.charCodeAt(2) * 7) % 11);
  }, [buildTarget]);
  const missing = missingLetter(missingTarget);
  const missingChoices = useMemo(() => {
    const others = [...'بتثجحخدذرزسشصضطظعغفقكلمنهوي'].filter((c) => c !== missing.missing).slice(round % 5, (round % 5) + count - 1);
    return [missing.missing, ...others].sort().map((c) => ({
      id: c, ariaLabel: c, label: <span className="choice-letter" lang="ar" dir="rtl">{c}</span>,
    }));
  }, [missing.missing, count, round]);

  return <article className="letters-page">
    <Link className="back-link" to="/#worlds">{ar ? '→' : '←'} {ar ? 'عودة إلى خريطة العوالم' : 'Zurück zur Weltenkarte'}</Link>
    <header className="letters-hero">
      <div><p className="eyebrow">{ar ? 'المرحلة 2.3 · نشاط تفاعلي' : 'Phase 2.3 · Interaktiv'}</p>
        <h1>{ar ? 'عالم الكلمات' : 'Wörterwelt'}</h1>
        <p>{ar
          ? 'اكتشف كلمات عربية حقيقية بصوتها الأصلي ومعناها الألماني، طابقها مع الصورة والمعنى، وابنِها حرفًا حرفًا. الألمانية تساعدك، والعربية هي وجهتك.'
          : 'Entdecke echte arabische Wörter mit Originalstimme und deutscher Bedeutung, ordne Bild und Bedeutung zu und baue Wörter Buchstabe für Buchstabe. Deutsch hilft dir, Arabisch ist dein Ziel.'}</p>
        <p className="hint">{ar
          ? '28 كلمة بصوت أصلي موثق، و5 كلمات مدرسية من الموقع الأصلي بلا تسجيل موثق بعد — بلا زر صوت وهمي.'
          : '28 Wörter mit geprüfter Originalaufnahme und 5 Schulwörter von der Originalseite noch ohne geprüfte Aufnahme – ohne falschen Tonknopf.'}</p></div>
      <div className="progress-card" aria-live="polite">
        <strong>{discovered} / {words.length}</strong>
        <span>{ar ? 'كلمة سمعتها' : 'Wörter gehört'}</span>
        <progress max={words.length} value={discovered} aria-label={ar ? 'تقدم الكلمات' : 'Wörterfortschritt'} />
        <small>{ar ? `أنشطة كلمات مكتملة: ${completed}` : `Abgeschlossene Wörter-Aktivitäten: ${completed}`}</small>
      </div>
    </header>

    <p><Link className="button button--primary" to="/worlds/games-city">{ar ? 'بحث الكلمات وكلمات من حروفي وتكوين كلمة · Wörtersuche' : 'حروفي: Wörtersuche und Wort bilden'}</Link></p>
    <div className="level-switch" role="group" aria-label={ar ? 'اختر مستوى التعلم' : 'Lernweg wählen'}>
      {levels.map((l) => <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
        {l.name[locale]}<small>{l.age[locale]}</small></button>)}
    </div>
    {audioError && <p role="alert">{ar ? 'تعذر تشغيل الصوت الآن.' : 'Der Klang konnte nicht abgespielt werden.'}</p>}

    <section className="activity" aria-labelledby="discover-words-title">
      <p className="eyebrow">{ar ? 'اكتشف كلمات جديدة' : 'Neue Wörter entdecken'}</p>
      <h2 id="discover-words-title">{ar ? 'مفرداتي المصورة' : 'Mein Bildwortschatz'}</h2>
      <div className="level-switch" role="group" aria-label={ar ? 'فئات الكلمات' : 'Wortkategorien'}>
        {categories.map((c) => <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
          {ar ? c.ar : c.de}</button>)}
      </div>
      <div className="word-grid">
        {visible.map((w) => <div key={w.id} className="word-card">
          <span className="word-card__emoji" aria-hidden="true">{w.emoji}</span>
          <strong lang="ar" dir="rtl">{w.ar}</strong>
          <span lang="de" dir="ltr">{w.de}</span>
          <small lang="ar" dir="rtl">{w.sentenceAr}</small>
          <small lang="de" dir="ltr">{w.sentenceDe}</small>
          {playBtn(w)}
        </div>)}
      </div>
    </section>

    <ActivityShell locale={locale}
      title={ar ? 'طابق الكلمة مع الصورة' : 'Wort und Bild zuordnen'}
      objective={ar ? 'هدف النشاط: ربط الكلمة بالصورة' : 'Ziel: Wort und Bild verbinden'}
      instruction={ar ? `اختر صورة كلمة «${imageTarget.ar}».` : `Wähle das Bild zum Wort „${imageTarget.ar}“ (${imageTarget.de}).`}>
      <p className="word-prompt" lang="ar" dir="rtl">{imageTarget.ar}</p>
      <ChoiceActivity key={`image-${round}-${level}`} locale={locale} answerId={imageTarget.id}
        hint={ar ? `«${imageTarget.ar}» تعني ${imageTarget.de}.` : `„${imageTarget.ar}“ bedeutet ${imageTarget.de}.`}
        onResult={(c) => record(`words-image-${imageTarget.id}-${level}`, c)}
        choices={wordChoices(imageTarget, count, pool).map((w) => wordChoice(w, 'emoji'))} />
      {nextBtn(() => setRound(round + 1))}
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'طابق الكلمة مع معناها الألماني' : 'Wort und deutsche Bedeutung'}
      objective={ar ? 'هدف النشاط: المعنى بالألمانية' : 'Ziel: Bedeutung auf Deutsch'}
      instruction={ar ? `ما معنى «${meaningTarget.ar}» بالألمانية؟` : `Was bedeutet „${meaningTarget.ar}“ auf Deutsch?`}>
      <p className="word-prompt" lang="ar" dir="rtl">{meaningTarget.ar}</p>
      {playBtn(meaningTarget)}
      <ChoiceActivity key={`meaning-${round}-${level}`} locale={locale} answerId={meaningTarget.id}
        hint={ar ? meaningTarget.sentenceAr : meaningTarget.sentenceDe}
        onResult={(c) => record(`words-meaning-${meaningTarget.id}-${level}`, c)}
        choices={wordChoices(meaningTarget, count, pool).map((w) => wordChoice(w, 'de'))} />
      {nextBtn(() => setRound(round + 1))}
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'اسمع واختر الكلمة' : 'Hören und Wort wählen'}
      objective={ar ? 'هدف النشاط: الاستماع والقراءة' : 'Ziel: Hören und lesen'}
      instruction={ar ? 'استمع إلى الكلمة الأصلية ثم اخترها مكتوبة.' : 'Höre das Originalwort und wähle es geschrieben.'}>
      {playBtn(listenTarget, ar ? 'اسمع الكلمة' : 'Wort hören')}
      <ChoiceActivity key={`listen-${round}-${level}`} locale={locale} answerId={listenTarget.id}
        hint={ar ? `الكلمة تعني ${listenTarget.de}.` : `Das Wort bedeutet ${listenTarget.de}.`}
        onResult={(c) => record(`words-listen-${listenTarget.id}-${level}`, c)}
        choices={wordChoices(listenTarget, count, pool.filter((w) => w.audio)).map((w) => wordChoice(w, 'ar'))} />
      {nextBtn(() => setRound(round + 1))}
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'ابنِ الكلمة' : 'Wort bauen'}
      objective={ar ? 'هدف النشاط: ترتيب الحروف من اليمين' : 'Ziel: Buchstaben von rechts ordnen'}
      instruction={ar
        ? `رتّب الحروف لتكوين كلمة تعني ${buildTarget.de}، وابدأ من اليمين.`
        : `Ordne die Buchstaben zu dem Wort für ${buildTarget.de}, beginnend von rechts.`}>
      <p className="word-prompt" aria-hidden="true">{buildTarget.emoji}</p>
      <div className="build-slots" lang="ar" dir="rtl" aria-live="polite"
        aria-label={ar ? `الكلمة المبنية: ${built.join('') || 'فارغة'}` : `Gebautes Wort: ${built.join('') || 'leer'}`}>
        {[...buildTarget.ar].map((_, i) => <span key={i}>{built[i] ?? 'ـ'}</span>)}
      </div>
      <div className="choice-grid" role="group" aria-label={ar ? 'حروف الكلمة' : 'Buchstaben des Wortes'}>
        {buildLetters.map(({ c, key }, i) => {
          const usedCount = built.filter((b) => b === c).length;
          const occurrence = buildLetters.slice(0, i + 1).filter((x) => x.c === c).length;
          const used = occurrence <= usedCount;
          return <button key={key} type="button" className="choice-button" disabled={used || buildStatus === 'correct'}
            aria-label={`${c}`} onClick={() => {
              const next = [...built, c];
              setBuilt(next);
              if (next.length === [...buildTarget.ar].length) {
                const ok = next.join('') === buildTarget.ar;
                setBuildStatus(ok ? 'correct' : 'retry');
                record(`words-build-${buildTarget.id}-${level}`, ok);
              }
            }}><span className="choice-letter" lang="ar" dir="rtl">{c}</span></button>;
        })}
      </div>
      <div className="activity__feedback" aria-live="polite">
        {buildStatus === 'correct' && <strong>{ar ? `رائع، بنيت «${buildTarget.ar}»! ⭐` : `Sehr gut, du hast „${buildTarget.ar}“ gebaut! ⭐`}</strong>}
        {buildStatus === 'retry' && <strong>{ar ? 'حاول مرة أخرى، أنت قريب.' : 'Kein Problem, versuch es noch einmal.'}</strong>}
      </div>
      <div className="sound-row">
        <button type="button" className="button button--quiet" onClick={() => { setBuilt([]); setBuildStatus('idle'); }}>
          {ar ? 'ابدأ من جديد' : 'Noch einmal beginnen'}</button>
        {playBtn(buildTarget)}
        {nextBtn(() => { setRound(round + 1); setBuilt([]); setBuildStatus('idle'); })}
      </div>
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'أكمل الحرف الناقص' : 'Fehlenden Buchstaben ergänzen'}
      objective={ar ? 'هدف النشاط: ملاحظة حروف الكلمة' : 'Ziel: Buchstaben im Wort sehen'}
      instruction={ar ? `ما الحرف الناقص في كلمة تعني ${missingTarget.de}؟` : `Welcher Buchstabe fehlt in dem Wort für ${missingTarget.de}?`}>
      <p className="word-prompt" lang="ar" dir="rtl">{missing.shown}</p>
      <ChoiceActivity key={`missing-${round}-${level}`} locale={locale} answerId={missing.missing}
        hint={ar ? `الكلمة كاملة: «${missingTarget.ar}».` : `Das ganze Wort: „${missingTarget.ar}“.`}
        onResult={(c) => record(`words-missing-${missingTarget.id}-${level}`, c)}
        choices={missingChoices} />
      {nextBtn(() => setRound(round + 1))}
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'الكلمة في جملة' : 'Wort im Satz'}
      objective={ar ? 'هدف النشاط: فهم الكلمة في سياق' : 'Ziel: Wort im Zusammenhang verstehen'}
      instruction={ar ? 'اقرأ الجملة واختر الكلمة التي تناسب الصورة.' : 'Lies den Satz und wähle das Wort zum Bild.'}>
      <p className="word-prompt" aria-hidden="true">{contextTarget.emoji}</p>
      <p lang="ar" dir="rtl">{contextTarget.sentenceAr.replace(contextTarget.ar, '……')}</p>
      <p lang="de" dir="ltr">{contextTarget.sentenceDe}</p>
      <ChoiceActivity key={`context-${round}-${level}`} locale={locale} answerId={contextTarget.id}
        hint={ar ? contextTarget.sentenceAr : contextTarget.sentenceDe}
        onResult={(c) => record(`words-context-${contextTarget.id}-${level}`, c)}
        choices={wordChoices(contextTarget, count, pool).map((w) => wordChoice(w, 'ar'))} />
      {nextBtn(() => setRound(round + 1))}
    </ActivityShell>
  </article>;
}
