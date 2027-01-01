import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { levels } from '../data/content';
import { letters, type Letter } from '../data/letters';
import { LetterVideo } from '../components/LetterVideo';
import { ActivityShell, ChoiceActivity, optionCount, useProgress } from '../learning/engine';
import { createProtectedAudio } from '../security/media';

function choicesFor(target: Letter, count: number) {
  const others = letters.filter((l) => l.id !== target.id);
  const picked: Letter[] = [];
  for (let i = 0; picked.length < count - 1; i++) {
    const candidate = others[(target.id * 7 + i * 5) % others.length]!;
    if (!picked.includes(candidate)) picked.push(candidate);
  }
  return [...picked, target].sort((a, b) => ((a.id * 13) % 29) - ((b.id * 13) % 29));
}

export function LettersPage() {
  const { locale, level, setLevel } = useApp();
  const ar = locale === 'ar';
  const [selected, setSelected] = useState<Letter>(letters[1]!);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { progress, discover, record, reset } = useProgress();
  const count = optionCount(level);
  const choices = useMemo(() => choicesFor(selected, count), [selected, count]);
  const formLabels = ar ? ['منفصل', 'في البداية', 'في الوسط', 'في النهاية'] : ['Allein', 'Am Anfang', 'In der Mitte', 'Am Ende'];

  async function play(letter: Letter) {
    setAudioError(false);
    try {
      const mod = await letter.exampleAudio();
      audioRef.current?.pause();
      const audio = createProtectedAudio(mod.default);
      audioRef.current = audio;
      await audio.play();
      discover(`letter-${letter.id}`);
    } catch { setAudioError(true); }
  }
  function select(letter: Letter) { setSelected(letter); discover(`letter-${letter.id}`); }

  return <article className="letters-page">
    <Link className="back-link" to="/#worlds">{ar ? '→' : '←'} {ar ? 'عودة إلى خريطة العوالم' : 'Zurück zur Weltenkarte'}</Link>
    <header className="letters-hero">
      <div><p className="eyebrow">{ar ? 'حُرُوفُنَا · UNSER ALPHABET' : 'حُرُوفُنَا · Unser Alphabet'}</p>
        <h1>{ar ? 'كل حرف هو مغامرة!' : 'Jeder Buchstabe ist ein Abenteuer!'}</h1>
        <p>{ar ? 'اضغط على أي حرف لتسمع اسمه وتكتشف كلمة تبدأ به. Tippe auf einen Buchstaben und höre seinen Namen.' : 'Tippe auf einen Buchstaben und höre seinen Namen. اضغط على أي حرف لتسمع اسمه وتكتشف كلمة تبدأ به.'}</p></div>
      <div className="progress-card" aria-live="polite">
        <strong>{progress.discovered.length} / 28</strong>
        <span>{ar ? 'حرفًا اكتشفته' : 'Buchstaben entdeckt'}</span>
        <progress max={28} value={progress.discovered.length} aria-label={ar ? 'تقدم الحروف' : 'Buchstabenfortschritt'} />
        <small>{ar ? `أنشطة مكتملة: ${progress.completed.length}` : `Abgeschlossene Aktivitäten: ${progress.completed.length}`}</small>
        <button type="button" className="button button--quiet" onClick={reset}>{ar ? 'إعادة التقدم' : 'Fortschritt zurücksetzen'}</button>
      </div>
    </header>

    <div className="level-switch" role="group" aria-label={ar ? 'اختر مستوى التعلم' : 'Lernweg wählen'}>
      {levels.map((l) => <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
        {l.name[locale]}<small>{l.age[locale]}</small></button>)}
    </div>

    <section aria-labelledby="letters-title">
      <h2 id="letters-title">{ar ? 'اختر حرفًا' : 'Wähle einen Buchstaben'}</h2>
      <div className="letter-grid">
        {letters.map((letter) => <button key={letter.id} type="button" className="letter-card"
          aria-pressed={selected.id === letter.id}
          data-discovered={progress.discovered.includes(`letter-${letter.id}`)} onClick={() => select(letter)}>
          <span lang="ar" dir="rtl">{letter.glyph}</span><small>{ar ? letter.nameAr : letter.nameDe}</small>
        </button>)}
      </div>
    </section>

    <section className="letter-detail" aria-labelledby="letter-detail-title">
      <div className="letter-detail__glyph" lang="ar" dir="rtl" aria-hidden="true">{selected.glyph}</div>
      <div>
        <h2 id="letter-detail-title">{ar ? `حرف ${selected.nameAr}` : `Der Buchstabe ${selected.nameDe}`}</h2>
        <p><strong lang="ar" dir="rtl">{selected.exampleAr}</strong> — {selected.exampleDe}</p>
        <p className="hint">{ar
          ? `اسم الحرف: «${selected.nameAr}». التسجيل ينطق كلمة تبدأ بهذا الحرف: «${selected.exampleAr}».`
          : `Name des Buchstabens: „${selected.nameDe}“. Die Aufnahme spricht ein Wort, das mit diesem Buchstaben beginnt: „${selected.exampleAr}“ (${selected.exampleDe}).`}</p>
        <p>{selected.connects
          ? (ar ? 'هذا الحرف يتصل بالحرف الذي بعده.' : 'Dieser Buchstabe verbindet sich mit dem nächsten.')
          : (ar ? 'هذا من الحروف الستة التي لا تتصل بما بعدها: ا د ذ ر ز و.' : 'Einer der sechs Buchstaben, die sich nicht mit dem nächsten verbinden: ا د ذ ر ز و.')}</p>
        <button type="button" className="button button--primary" onClick={() => void play(selected)}>
          🔊 {ar ? `اسمع كلمة المثال «${selected.exampleAr}»` : `Beispielwort „${selected.exampleAr}“ hören`}</button>
        {audioError && <p role="alert">{ar ? 'تعذر تشغيل الصوت الآن.' : 'Der Klang konnte nicht abgespielt werden.'}</p>}
        <h3>{ar ? 'أَشْكَالُ الْحُرُوف · BUCHSTABENFORMEN — للحرف أشكال مختلفة!' : 'أَشْكَالُ الْحُرُوف · Buchstabenformen'}</h3>
        <p className="hint">{ar ? 'يتغيّر شكل الحرف حسب مكانه في الكلمة، عندما يكون منفردًا أو في أولها أو وسطها أو آخرها. Die Form hängt von seiner Position im Wort ab.' : 'Die Form hängt von seiner Position im Wort ab. يتغيّر شكل الحرف حسب مكانه في الكلمة.'}</p>
        <div className="forms-grid">
          {selected.forms.map((form, i) => <div key={formLabels[i]}><span lang="ar" dir="rtl">{form}</span><small>{formLabels[i]}</small></div>)}
        </div>
      </div>
    </section>

    <LetterVideo letter={selected} ar={ar} onPlayExample={() => void play(selected)} />

    <section aria-labelledby="nonconnectors-title">
      <p className="eyebrow">{ar ? 'قَاعِدَةٌ مُهِمَّة · WICHTIGE REGEL' : 'قَاعِدَةٌ مُهِمَّة · Wichtige Regel'}</p>
      <h2 id="nonconnectors-title">{ar ? '٦ حروف لا تتصل بما بعدها' : '6 Buchstaben verbinden sich nicht mit dem nächsten'}</h2>
      <p>{ar ? 'هذه الحروف تتصل بالحرف الذي قبلها من اليمين، لكنها لا تتصل بالحرف الذي بعدها من اليسار. Sie verbinden sich mit dem Buchstaben rechts, aber nicht mit dem folgenden Buchstaben links.' : 'Sie verbinden sich mit dem Buchstaben rechts, aber nicht mit dem folgenden Buchstaben links. هذه الحروف تتصل بالحرف الذي قبلها من اليمين، لكنها لا تتصل بالحرف الذي بعدها من اليسار.'}</p>
      <div className="nonconnectors">
        {letters.filter((l) => !l.connects).map((l) => { const legacyExample: Record<string, [string, string]> = { 'ا': ['بَاب', 'Tür'], 'د': ['مَدْرَسَة', 'Schule'], 'ذ': ['بِذْرَة', 'Samen'], 'ر': ['كُرَة', 'Ball'], 'ز': ['مَزْرَعَة', 'Bauernhof'], 'و': ['حِوَار', 'Dialog'] }; const ex = legacyExample[l.glyph] ?? [l.exampleAr, l.exampleDe]; return (
          <article key={l.id}>
            <span className="nc-glyph" lang="ar" dir="rtl">{l.glyph}</span>
            <strong>{l.nameAr} · {ex[1]}</strong>
            <span lang="ar" dir="rtl">{ex[0]}</span>
            <small>{ar ? '✓ يتصل بالحرف السابق على اليمين · ✕ لا يتصل بالحرف التالي على اليسار' : '✓ Verbindung nach rechts · ✕ Keine Verbindung nach links'}</small>
          </article>
        ); })}
      </div>
    </section>

    <ActivityShell locale={locale}
      title={ar ? 'اسمع الكلمة واختر أول حرف' : 'Wort hören und ersten Buchstaben wählen'}
      objective={ar ? 'هدف النشاط: تمييز الحرف' : 'Ziel: Buchstaben erkennen'}
      instruction={ar ? 'اضغط زر الصوت واستمع إلى كلمة المثال، ثم اختر الحرف الذي تبدأ به الكلمة.' : 'Tippe auf den Klang, höre das Beispielwort und wähle dann den Buchstaben, mit dem das Wort beginnt.'}>
      <button type="button" className="button button--secondary" onClick={() => void play(selected)}>🔊 {ar ? 'اسمع كلمة المثال' : 'Beispielwort hören'}</button>
      <ChoiceActivity locale={locale} answerId={String(selected.id)}
        hint={ar ? `الكلمة التي سمعتها هي «${selected.exampleAr}». انظر إلى أول حرف فيها.` : `Das gehörte Wort ist „${selected.exampleAr}“ (${selected.exampleDe}). Schau auf seinen ersten Buchstaben.`}
        onResult={(correct) => record(`letters-listen-${selected.id}-${level}`, correct)}
        choices={choices.map((l) => ({ id: String(l.id), ariaLabel: `${l.glyph} ${l.nameAr}`,
          label: <span className="choice-letter" lang="ar" dir="rtl">{level === 'explore' ? l.forms[2] : l.glyph}</span> }))} />
      {level !== 'discover' && <p className="hint">{ar
        ? `تحدي إضافي: ابحث عن ${selected.glyph} داخل كلمة «${selected.exampleAr}».`
        : `Extra: Finde ${selected.glyph} im Wort „${selected.exampleAr}“.`}</p>}
    </ActivityShell>
  </article>;
}
