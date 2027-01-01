import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { levels } from '../data/content';
import { letters, type Letter } from '../data/letters';
import { challengeRounds, harakat, letterById, similarPairs, soundChoices } from '../data/sounds';
import { ActivityShell, ChoiceActivity, optionCount, useProgress } from '../learning/engine';
import { createProtectedAudio } from '../security/media';

export function SoundsPage() {
  const { locale, level, setLevel } = useApp();
  const ar = locale === 'ar';
  const { progress, discover, record } = useProgress();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playToken = useRef(0);
  useEffect(() => () => { playToken.current++; audioRef.current?.pause(); }, []);
  const [playing, setPlaying] = useState<number | null>(null);
  const [audioError, setAudioError] = useState(false);
  const [round, setRound] = useState(0);
  const [pairIdx, setPairIdx] = useState(0);
  const [sameRound, setSameRound] = useState(0);
  const [harakaIdx, setHarakaIdx] = useState(0);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [challengeScore, setChallengeScore] = useState(0);
  const [challengeDone, setChallengeDone] = useState(false);

  const target = letters[(round * 5 + 1) % 28]!;
  const pair = similarPairs[pairIdx % similarPairs.length]!;
  const pairTarget = letterById(pair[round % 2]!);
  const sameA = letters[(sameRound * 3 + 1) % 28]!;
  const sameB = sameRound % 2 === 0 ? sameA : letters[(sameRound * 3 + 8) % 28]!;
  const haraka = harakat[harakaIdx % harakat.length]!;
  const challengeLength = level === 'discover' ? 3 : challengeRounds.length;
  const challenge = challengeRounds[Math.min(challengeIdx, challengeLength - 1)]!;
  const count = optionCount(level);
  const soundsDiscovered = progress.discovered.filter((d) => d.startsWith('sound-')).length;
  const soundsCompleted = progress.completed.filter((c) => c.startsWith('sounds-')).length;

  async function play(letter: Letter) {
    const token = ++playToken.current;
    setAudioError(false);
    try {
      const mod = await letter.exampleAudio();
      if (token !== playToken.current) return; // superseded by a newer tap: no overlap
      audioRef.current?.pause();
      const audio = createProtectedAudio(mod.default);
      audioRef.current = audio;
      setPlaying(letter.id);
      audio.onended = () => setPlaying(null);
      await audio.play();
      discover(`sound-${letter.id}`);
    } catch { setPlaying(null); setAudioError(true); }
  }
  const playBtn = (letter: Letter, label?: string) => (
    <button type="button" className="button button--secondary" onClick={() => void play(letter)}
      aria-label={`${label ?? (ar ? 'اسمع كلمة المثال' : 'Beispielwort hören')} · ${letter.exampleAr}`}>
      {playing === letter.id ? '♪ …' : '🔊'} {label ?? (ar ? 'اسمع كلمة المثال' : 'Beispielwort hören')}
    </button>
  );
  const letterChoices = (t: Letter) => soundChoices(t, count).map((l) => ({
    id: String(l.id), ariaLabel: `${l.glyph} ${l.nameAr}`,
    label: <span className="choice-letter" lang="ar" dir="rtl">{l.glyph}</span>,
  }));
  const nextBtn = (fn: () => void) => (
    <button type="button" className="button button--quiet" onClick={fn}>
      {ar ? 'التالي ←' : 'Weiter →'}</button>
  );
  const harakaChoices = useMemo(() => {
    const others = harakat.filter((h) => h.id !== haraka.id).slice(0, count - 1);
    const ordered=[haraka,...others]; const rot=harakaIdx%ordered.length;
    return [...ordered.slice(rot),...ordered.slice(0,rot)].map((h) => ({
      id: h.id, ariaLabel: `${h.syllable} ${h.nameAr}`,
      label: <span className="choice-letter" lang="ar" dir="rtl">{h.syllable}</span>,
    }));
  }, [haraka, count, harakaIdx]);

  return <article className="letters-page">
    <Link className="back-link" to="/#worlds">{ar ? '→' : '←'} {ar ? 'عودة إلى خريطة العوالم' : 'Zurück zur Weltenkarte'}</Link>
    <header className="letters-hero">
      <div><p className="eyebrow">{ar ? 'المرحلة 2 · نشاط تفاعلي' : 'Phase 2 · Interaktiv'}</p>
        <h1>{ar ? 'عالم الأصوات والحركات' : 'Laute- und Harakat-Welt'}</h1>
        <p>{ar
          ? 'استمع إلى كلمات عربية أصلية وميّز الصوت الذي تبدأ به، وقارن الأصوات المتشابهة، واكتشف الحركات. الألمانية تساعدك، والعربية هي وجهتك.'
          : 'Höre echte arabische Wörter, erkenne ihren Anfangslaut, vergleiche ähnliche Laute und entdecke die Harakat. Deutsch hilft dir, Arabisch ist dein Ziel.'}</p>
        <p className="hint">{ar
          ? 'التسجيلات الأصلية تنطق كلمة مثال تبدأ بالحرف، وليست صوت الحرف منفردًا.'
          : 'Die Originalaufnahmen sprechen ein Beispielwort, das mit dem Buchstaben beginnt – nicht den einzelnen Buchstabenlaut.'}</p></div>
      <div className="progress-card" aria-live="polite">
        <strong>{soundsDiscovered} / 28</strong>
        <span>{ar ? 'صوتًا سمعته' : 'Laute gehört'}</span>
        <progress max={28} value={soundsDiscovered} aria-label={ar ? 'تقدم الأصوات' : 'Lautfortschritt'} />
        <small>{ar ? `أنشطة أصوات مكتملة: ${soundsCompleted}` : `Abgeschlossene Laut-Aktivitäten: ${soundsCompleted}`}</small>
      </div>
    </header>

    <div className="level-switch" role="group" aria-label={ar ? 'اختر مستوى التعلم' : 'Lernweg wählen'}>
      {levels.map((l) => <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
        {l.name[locale]}<small>{l.age[locale]}</small></button>)}
    </div>
    {audioError && <p role="alert">{ar ? 'تعذر تشغيل الصوت الآن.' : 'Der Klang konnte nicht abgespielt werden.'}</p>}

    <ActivityShell locale={locale}
      title={ar ? 'اسمع واختر الحرف' : 'Hören und Buchstaben wählen'}
      objective={ar ? 'هدف النشاط: تمييز الصوت الأول' : 'Ziel: Anfangslaut erkennen'}
      instruction={ar ? 'استمع إلى كلمة المثال، ثم اختر الحرف الذي تبدأ به الكلمة.' : 'Höre das Beispielwort und wähle den Buchstaben, mit dem es beginnt.'}>
      {playBtn(target)}
      <ChoiceActivity key={`listen-${round}-${level}`} locale={locale} answerId={String(target.id)}
        hint={ar ? `الكلمة هي «${target.exampleAr}».` : `Das Wort ist „${target.exampleAr}“ (${target.exampleDe}).`}
        onResult={(c) => record(`sounds-listen-${target.id}-${level}`, c)} choices={letterChoices(target)} />
      {nextBtn(() => setRound(round + 1))}
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'نفس الصوت أم مختلف؟' : 'Gleicher oder anderer Laut?'}
      objective={ar ? 'هدف النشاط: المقارنة السمعية' : 'Ziel: Hören und vergleichen'}
      instruction={ar ? 'استمع إلى الكلمتين. هل تبدآن بالحرف نفسه؟' : 'Höre beide Wörter. Beginnen sie mit demselben Buchstaben?'}>
      <div className="sound-row">{playBtn(sameA, ar ? 'الكلمة الأولى' : 'Erstes Wort')}{playBtn(sameB, ar ? 'الكلمة الثانية' : 'Zweites Wort')}</div>
      <ChoiceActivity key={`same-${sameRound}`} locale={locale} answerId={sameA.id === sameB.id ? 'same' : 'different'}
        hint={ar ? `الكلمتان: «${sameA.exampleAr}» و«${sameB.exampleAr}».` : `Die Wörter: „${sameA.exampleAr}“ und „${sameB.exampleAr}“.`}
        onResult={(c) => record(`sounds-same-${sameRound}`, c)}
        choices={[
          { id: 'same', ariaLabel: ar ? 'نفس الحرف' : 'Gleicher Buchstabe', label: <span>{ar ? 'نفس الحرف ✓' : 'Gleich ✓'}</span> },
          { id: 'different', ariaLabel: ar ? 'حرف مختلف' : 'Anderer Buchstabe', label: <span>{ar ? 'مختلف ✗' : 'Anders ✗'}</span> },
        ]} />
      {nextBtn(() => setSameRound(sameRound + 1))}
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'قارن الأصوات المتشابهة' : 'Ähnliche Laute vergleichen'}
      objective={ar ? 'هدف النشاط: التمييز الدقيق' : 'Ziel: Feine Unterschiede hören'}
      instruction={ar
        ? `استمع إلى «${letterById(pair[0]).exampleAr}» و«${letterById(pair[1]).exampleAr}»، ثم اسمع كلمة الاختبار واختر حرفها الأول.`
        : `Höre „${letterById(pair[0]).exampleAr}“ und „${letterById(pair[1]).exampleAr}“, dann das Testwort, und wähle seinen ersten Buchstaben.`}>
      <div className="sound-row">
        {playBtn(letterById(pair[0]), `${letterById(pair[0]).glyph} · ${letterById(pair[0]).exampleAr}`)}
        {playBtn(letterById(pair[1]), `${letterById(pair[1]).glyph} · ${letterById(pair[1]).exampleAr}`)}
        {playBtn(pairTarget, ar ? 'كلمة الاختبار' : 'Testwort')}
      </div>
      <ChoiceActivity key={`pair-${pairIdx}-${round}`} locale={locale} answerId={String(pairTarget.id)}
        hint={ar ? `كلمة الاختبار هي «${pairTarget.exampleAr}».` : `Das Testwort ist „${pairTarget.exampleAr}“.`}
        onResult={(c) => record(`sounds-pair-${pair[0]}-${pair[1]}`, c)}
        choices={pair.map((id) => { const l = letterById(id); return {
          id: String(l.id), ariaLabel: `${l.glyph} ${l.nameAr}`,
          label: <span className="choice-letter" lang="ar" dir="rtl">{l.glyph}</span> }; })} />
      {nextBtn(() => { setPairIdx(pairIdx + 1); setRound(round + 1); })}
    </ActivityShell>

    <section className="activity" aria-labelledby="harakat-title">
      <p className="eyebrow">{ar ? 'الْحَرَكَاتُ وَالْعَلَامَات · HARAKAT' : 'الْحَرَكَاتُ وَالْعَلَامَات · Harakat'}</p>
      <h2 id="harakat-title">{ar ? 'الحركات والعلامات' : 'Harakat und Zeichen'}</h2>
      <div className="haraka-grid">
        {harakat.map((h) => <div key={h.id} className="haraka-card">
          <span lang="ar" dir="rtl">{h.syllable}</span>
          <strong>{ar ? h.nameAr : h.nameDe}</strong>
          <small>{ar ? h.explainAr : h.explainDe}</small>
        </div>)}
      </div>
      <p className="hint">{ar
        ? 'بطاقات الحركات بصرية الآن؛ لا توجد تسجيلات أصلية موثقة للحركات منفردة.'
        : 'Die Harakat-Karten sind zurzeit visuell; es gibt keine geprüften Originalaufnahmen einzelner Harakat.'}</p>
      <h3>{ar ? `اختر المقطع الذي عليه ${haraka.nameAr}` : `Wähle die Silbe mit ${haraka.nameDe}`}</h3>
      <ChoiceActivity key={`haraka-${harakaIdx}-${level}`} locale={locale} answerId={haraka.id}
        hint={ar ? haraka.explainAr : haraka.explainDe}
        onResult={(c) => record(`sounds-haraka-${haraka.id}`, c)} choices={harakaChoices} />
      {nextBtn(() => setHarakaIdx(harakaIdx + 1))}
    </section>

    <ActivityShell locale={locale}
      title={ar ? 'تحدي الاستماع' : 'Hör-Challenge'}
      objective={ar ? `هدف النشاط: ${challengeLength} جولات` : `Ziel: ${challengeLength} Runden`}
      instruction={challengeDone
        ? (ar ? `انتهى التحدي! نتيجتك ${challengeScore} من ${challengeLength} ⭐` : `Challenge geschafft! Dein Ergebnis: ${challengeScore} von ${challengeLength} ⭐`)
        : (ar ? `الجولة ${challengeIdx + 1} من ${challengeLength}: اسمع الكلمة واختر حرفها الأول.` : `Runde ${challengeIdx + 1} von ${challengeLength}: Höre das Wort und wähle seinen ersten Buchstaben.`)}>
      {!challengeDone && <>
        {playBtn(challenge)}
        <ChoiceActivity key={`challenge-${challengeIdx}-${level}`} locale={locale} answerId={String(challenge.id)}
          hint={ar ? `الكلمة هي «${challenge.exampleAr}».` : `Das Wort ist „${challenge.exampleAr}“.`}
          onResult={(c) => {
            record(`sounds-challenge-${challenge.id}`, c);
            if (c) {
              setChallengeScore(challengeScore + 1);
              if (challengeIdx + 1 >= challengeLength) setChallengeDone(true);
              else setChallengeIdx(challengeIdx + 1);
            }
          }} choices={letterChoices(challenge)} />
      </>}
      {challengeDone && <button type="button" className="button button--primary"
        onClick={() => { setChallengeIdx(0); setChallengeScore(0); setChallengeDone(false); }}>
        {ar ? 'العب التحدي من جديد' : 'Challenge noch einmal spielen'}</button>}
    </ActivityShell>
  </article>;
}
