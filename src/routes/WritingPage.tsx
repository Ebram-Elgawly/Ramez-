import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { levels } from '../data/content';
import { letters } from '../data/letters';
import { formLabels, guideOpacity, hasInk, nonConnecting, penColors, writingWords, type Stroke } from '../data/writing';
import type { Word } from '../data/words';
import { ActivityShell, ChoiceActivity, optionCount, useProgress } from '../learning/engine';
import { createProtectedAudio } from '../security/media';

// Writing canvas: SVG with normalized (0..1) stroke coordinates, so drawing
// survives resize/orientation changes exactly. Pointer Events cover mouse,
// touch and stylus; touch-action:none prevents page scroll while drawing.
// No handwriting recognition is claimed and nothing is uploaded — strokes
// live only in component state (privacy by design).
function WritingCanvas({ guide, guideLabel, opacity, ar, onDone, doneLabel }: {
  guide: string; guideLabel: string; opacity: number; ar: boolean;
  onDone: () => void; doneLabel: string;
}) {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [color, setColor] = useState<string>(penColors[0]);
  const [showGuide, setShowGuide] = useState(opacity > 0);
  const [done, setDone] = useState(false);
  const drawing = useRef(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  useEffect(() => { setShowGuide(opacity > 0); }, [opacity]);
  const point = (e: PointerEvent<SVGSVGElement>) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
  };
  return <div>
    <svg ref={svgRef} className="writing-canvas" viewBox="0 0 100 62" role="img"
      aria-label={ar ? `لوحة كتابة: ${guideLabel}` : `Schreibfläche: ${guideLabel}`}
      onPointerDown={(e) => { drawing.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); setStrokes((s) => [...s, { color, points: [point(e)] }]); }}
      onPointerMove={(e) => { if (drawing.current) setStrokes((s) => s.map((st, i) => i === s.length - 1 ? { ...st, points: [...st.points, point(e)] } : st)); }}
      onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }}>
      <line x1="4" y1="46" x2="96" y2="46" className="writing-baseline" />
      {showGuide && <text x="50" y="46" textAnchor="middle" className="writing-guide" opacity={opacity || 0.3} lang="ar">{guide}</text>}
      {strokes.map((s, i) => <polyline key={i} fill="none" stroke={s.color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        points={s.points.map((p) => `${p.x * 100},${p.y * 62}`).join(' ')} />)}
    </svg>
    <div className="sound-row" role="group" aria-label={ar ? 'ألوان القلم' : 'Stiftfarben'}>
      {penColors.map((c) => <button key={c} type="button" className="pen-color" style={{ background: c }}
        aria-pressed={color === c} aria-label={ar ? `قلم ${c}` : `Stift ${c}`} onClick={() => setColor(c)} />)}
      <button type="button" className="button button--quiet" disabled={!strokes.length}
        onClick={() => setStrokes((s) => s.slice(0, -1))}>{ar ? 'تراجع' : 'Rückgängig'}</button>
      <button type="button" className="button button--quiet" disabled={!strokes.length}
        onClick={() => { setStrokes([]); setDone(false); }}>{ar ? 'امسح' : 'Löschen'}</button>
      <button type="button" className="button button--quiet" aria-pressed={showGuide}
        onClick={() => setShowGuide((v) => !v)}>{ar ? 'الدليل' : 'Vorlage'}</button>
      <button type="button" className="button button--primary" disabled={!hasInk(strokes)}
        onClick={() => { setDone(true); onDone(); }}>{doneLabel}</button>
    </div>
    <div className="activity__feedback" aria-live="polite">
      {done && <strong>{ar ? 'رائع، كتبتها بنفسك! ⭐' : 'Sehr gut, du hast es selbst geschrieben! ⭐'}</strong>}
    </div>
  </div>;
}

export function WritingPage() {
  const { locale, level, setLevel } = useApp();
  const ar = locale === 'ar';
  const { progress, discover, record } = useProgress();
  const [letterId, setLetterId] = useState(2);
  const [round, setRound] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playToken = useRef(0);
  useEffect(() => () => { playToken.current++; audioRef.current?.pause(); }, []);
  const letter = letters.find((l) => l.id === letterId) ?? letters[1]!;
  const pool = useMemo(() => writingWords(level), [level]);
  const copyWord: Word = pool[(round * 5 + 2) % pool.length]!;
  const formTarget = letters[(round * 7 + 4) % letters.length]!;
  const count = optionCount(level);
  const practiced = progress.discovered.filter((d) => d.startsWith('write-')).length;
  const completed = progress.completed.filter((c) => c.startsWith('writing-')).length;
  const opacity = guideOpacity(level);

  async function playWord(word: Word) {
    if (!word.audio) return;
    const token = ++playToken.current;
    try {
      const mod = await word.audio();
      if (token !== playToken.current) return;
      audioRef.current?.pause();
      const audio = createProtectedAudio(mod.default);
      audioRef.current = audio;
      await audio.play();
    } catch { /* honest silence; no fake success */ }
  }
  const formChoices = useMemo(() => {
    const others = letters.filter((l) => l.id !== formTarget.id).slice(round % 9, (round % 9) + count - 1);
    return [formTarget, ...others].sort((a, b) => a.id - b.id).map((l) => ({
      id: String(l.id), ariaLabel: `${l.forms[2]} ${l.glyph} ${ar ? l.nameAr : l.nameDe}`,
      label: <span className="choice-letter" lang="ar" dir="rtl">{l.forms[2]}</span>,
    }));
  }, [formTarget, count, round, ar]);

  return <article className="letters-page">
    <Link className="back-link" to="/#worlds">{ar ? '→' : '←'} {ar ? 'عودة إلى خريطة العوالم' : 'Zurück zur Weltenkarte'}</Link>
    <header className="letters-hero">
      <div><p className="eyebrow">{ar ? 'وَقْتُ التَّمْرِين · ÜBUNGSZEIT' : 'وَقْتُ التَّمْرِين · Übungszeit'}</p>
        <h1>{ar ? 'هيا نتدرّب! اكتب الحرف · Schreibwerkstatt' : 'هيا نتدرّب! Schreibwerkstatt'}</h1>
        <p>{ar
          ? 'نتتبّع الحروف ونكتبها بأيدينا من اليمين إلى اليسار، ونرى كيف يتغير شكل الحرف داخل الكلمة. الألمانية تساعدك، والعربية هي وجهتك.'
          : 'Wir spuren Buchstaben nach und schreiben sie selbst von rechts nach links und sehen, wie sich ihre Form im Wort verändert. Deutsch hilft dir, Arabisch ist dein Ziel.'}</p>
        <p className="hint">{ar
          ? 'لا توجد قراءة آلية لخط اليد هنا، ورسمك يبقى على جهازك فقط ولا يُرفع لأي مكان.'
          : 'Es gibt hier keine automatische Handschrifterkennung, und deine Zeichnung bleibt nur auf deinem Gerät.'}</p></div>
      <div className="progress-card" aria-live="polite">
        <strong>{practiced} / 28</strong>
        <span>{ar ? 'حرفًا تدرّبت على كتابته' : 'Buchstaben geübt'}</span>
        <progress max={28} value={practiced} aria-label={ar ? 'تقدم الكتابة' : 'Schreibfortschritt'} />
        <small>{ar ? `أنشطة كتابة مكتملة: ${completed}` : `Abgeschlossene Schreib-Aktivitäten: ${completed}`}</small>
      </div>
    </header>

    <div className="level-switch" role="group" aria-label={ar ? 'اختر مستوى التعلم' : 'Lernweg wählen'}>
      {levels.map((l) => <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
        {l.name[locale]}<small>{l.age[locale]}</small></button>)}
    </div>

    <section className="activity" aria-labelledby="direction-title">
      <p className="eyebrow">{ar ? 'اتجاه الكتابة' : 'Schreibrichtung'}</p>
      <h2 id="direction-title">{ar ? 'نكتب من اليمين إلى اليسار' : 'Wir schreiben von rechts nach links'}</h2>
      <p className="activity__instruction">{ar
        ? 'ابدأ من اليمين وامشِ إلى اليسار، مثل كلمة «كتاب»: ك ثم ت ثم ا ثم ب.'
        : 'Beginne rechts und gehe nach links, wie beim Wort „كتاب“: ك, dann ت, dann ا, dann ب.'}</p>
      <p className="word-prompt" lang="ar" dir="rtl">كِتَاب <span aria-hidden="true">←</span></p>
      <p lang="ar" dir="rtl">ك ← ت ← ا ← ب</p>
    </section>

    <ActivityShell locale={locale}
      title={ar ? 'تتبّع الحرف واكتبه' : 'Buchstaben nachspuren und schreiben'}
      objective={ar ? 'هدف النشاط: كتابة الحرف باليد' : 'Ziel: Buchstaben mit der Hand schreiben'}
      instruction={ar
        ? `اختر حرفًا ثم تتبّعه بإصبعك أو الفأرة. ${level === 'explore' ? 'اكتب وحدك، والدليل عند الحاجة فقط.' : 'الدليل يساعدك، ولا يلزم أن يكون رسمك كاملًا.'}`
        : `Wähle einen Buchstaben und spure ihn mit Finger oder Maus nach. ${level === 'explore' ? 'Schreibe allein, die Vorlage nur bei Bedarf.' : 'Die Vorlage hilft dir, perfekt muss es nicht sein.'}`}>
      <div className="letter-grid" role="group" aria-label={ar ? 'اختر حرفًا للكتابة' : 'Buchstaben zum Schreiben wählen'}>
        {letters.map((l) => <button key={l.id} type="button" className="letter-card" aria-pressed={letterId === l.id}
          onClick={() => setLetterId(l.id)}>
          <span lang="ar" dir="rtl">{l.glyph}</span><small>{ar ? l.nameAr : l.nameDe}</small></button>)}
      </div>
      <p className="word-prompt" lang="ar" dir="rtl">{letter.glyph} · {ar ? letter.nameAr : letter.nameDe}</p>
      <WritingCanvas key={`${letter.id}-${level}`} guide={letter.glyph} opacity={opacity} ar={ar}
        guideLabel={ar ? `حرف ${letter.nameAr}` : `Buchstabe ${letter.nameDe}`}
        doneLabel={ar ? 'انتهيت ✓' : 'Fertig ✓'}
        onDone={() => { discover(`write-${letter.id}`); record(`writing-trace-${letter.id}-${level}`, true); }} />
    </ActivityShell>

    <section className="activity" aria-labelledby="forms-title">
      <p className="eyebrow">{ar ? 'أشكال الحرف' : 'Buchstabenformen'}</p>
      <h2 id="forms-title">{ar ? `أشكال حرف «${letter.nameAr}»` : `Formen von „${letter.nameDe}“`}</h2>
      <div className="forms-grid">
        {letter.forms.map((f, i) => <div key={i} className="haraka-card">
          <span lang="ar" dir="rtl">{f}</span><strong>{ar ? formLabels[i]!.ar : formLabels[i]!.de}</strong></div>)}
      </div>
      <p>{letter.connects
        ? (ar ? `حرف «${letter.glyph}» يتصل بالحرف الذي قبله والذي بعده.` : `„${letter.glyph}“ verbindet sich mit dem Buchstaben davor und danach.`)
        : (ar ? `حرف «${letter.glyph}» يتصل بما قبله، لكنه لا يتصل بالحرف الذي بعده أبدًا.` : `„${letter.glyph}“ verbindet sich mit dem Buchstaben davor, aber niemals mit dem danach.`)}</p>
      <p className="hint">{ar
        ? `الحروف الستة التي لا تتصل بما بعدها: ${nonConnecting.map((l) => l.glyph).join(' ')}`
        : `Die sechs Buchstaben, die sich nicht nach vorne verbinden: ${nonConnecting.map((l) => l.glyph).join(' ')}`}</p>
    </section>

    <ActivityShell locale={locale}
      title={ar ? 'اعرف شكل الحرف في وسط الكلمة' : 'Erkenne die Form in der Wortmitte'}
      objective={ar ? 'هدف النشاط: أشكال الحروف داخل الكلمات' : 'Ziel: Buchstabenformen in Wörtern'}
      instruction={ar ? `أي حرف تراه في وسط الكلمة؟ تلميح: اسمه «${formTarget.nameAr}».` : `Welchen Buchstaben siehst du in der Wortmitte? Tipp: Er heißt „${formTarget.nameDe}“.`}>
      <ChoiceActivity key={`form-${round}-${level}`} locale={locale} answerId={String(formTarget.id)}
        hint={ar ? `الحرف هو «${formTarget.glyph}» مثل كلمة «${formTarget.exampleAr}».` : `Es ist „${formTarget.glyph}“ wie in „${formTarget.exampleAr}“.`}
        onResult={(c) => record(`writing-form-${formTarget.id}-${level}`, c)}
        choices={formChoices} />
      <button type="button" className="button button--quiet" onClick={() => setRound(round + 1)}>{ar ? 'التالي ←' : 'Weiter →'}</button>
    </ActivityShell>

    <ActivityShell locale={locale}
      title={ar ? 'انسخ الكلمة واكتبها' : 'Wort abschreiben'}
      objective={ar ? 'هدف النشاط: كتابة كلمة كاملة' : 'Ziel: Ein ganzes Wort schreiben'}
      instruction={ar
        ? `اكتب كلمة «${copyWord.ar}» (${copyWord.de}) من اليمين إلى اليسار.`
        : `Schreibe das Wort „${copyWord.ar}“ (${copyWord.de}) von rechts nach links.`}>
      <p className="word-prompt" aria-hidden="true">{copyWord.emoji}</p>
      <p className="word-prompt" lang="ar" dir="rtl">{copyWord.ar}</p>
      {copyWord.audio
        ? <button type="button" className="button button--secondary" onClick={() => void playWord(copyWord)}
            aria-label={`${ar ? 'اسمع الكلمة' : 'Wort hören'} · ${copyWord.ar}`}>🔊 {ar ? 'اسمع الكلمة' : 'Wort hören'}</button>
        : <small className="hint">{ar ? 'لا يوجد تسجيل موثق لهذه الكلمة بعد.' : 'Für dieses Wort gibt es noch keine geprüfte Aufnahme.'}</small>}
      <WritingCanvas key={`copy-${copyWord.id}-${level}`} guide={copyWord.ar} opacity={opacity} ar={ar}
        guideLabel={ar ? `كلمة ${copyWord.ar}` : `Wort ${copyWord.ar}`}
        doneLabel={ar ? 'كتبت الكلمة ✓' : 'Wort geschrieben ✓'}
        onDone={() => record(`writing-copy-${copyWord.id}-${level}`, true)} />
      <button type="button" className="button button--quiet" onClick={() => setRound(round + 1)}>{ar ? 'كلمة أخرى ←' : 'Anderes Wort →'}</button>
    </ActivityShell>
  </article>;
}
