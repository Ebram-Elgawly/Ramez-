import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { LegacyAudioButton } from '../components/LegacyAudioButton';
import {
  ageOptions, dictationItems, gradeOptions, hobbyOptions, schoolOptions, weekendSentences,
  type DictationItem, type IntroOption,
} from '../data/listening';
import { useProgress } from '../learning/engine';

function normalize(text: string): string {
  return text.replace(/[ً-ٰٟ]/g, '').replace(/[.!؟?،,]/g, '').replace(/\s+/g, ' ').trim();
}

export function ListeningPage({ only, embedded = false }: { only?: string; embedded?: boolean } = {}) {
  const show = (id: string) => !only || only === id;
  const { locale } = useApp();
  const ar = locale === 'ar';
  const { progress, record } = useProgress();
  const fallback = ar ? 'صوت الجهاز مؤقتًا لملف غير موجود في الأرشيف' : 'Gerätestimme für eine im Archiv fehlende Datei';

  // Dictation (team of three, 30 sentences per level, listen before writing)
  const [dictLevel, setDictLevel] = useState<DictationItem['level']>('easy');
  const [dictIndex, setDictIndex] = useState(1);
  const dictItem = dictationItems.find((d) => d.level === dictLevel && d.index === dictIndex)!;
  const [writings, setWritings] = useState(['', '', '']);
  const [revealed, setRevealed] = useState(false);
  const [dictMsg, setDictMsg] = useState('');
  const [dictChecked, setDictChecked] = useState('');
  const dictDone = progress.completed.filter((c) => c.startsWith('dictation-')).length;

  // Weekend story builder
  const categories = useMemo(() => [...new Set(weekendSentences.map((s) => s.categoryAr))], []);
  const [category, setCategory] = useState(categories[0]!);
  const [chosenWeekend, setChosenWeekend] = useState<number[]>([]);

  // Self-introduction (session only; no photo, nothing stored)
  const [nameAr, setNameAr] = useState('');
  const [nameDe, setNameDe] = useState('');
  const [age, setAge] = useState<IntroOption>(ageOptions[2]!);
  const [grade, setGrade] = useState<IntroOption>(gradeOptions[2]!);
  const [hobby, setHobby] = useState<IntroOption>(hobbyOptions.find((h) => h.id === 'hobby-drawing')!);
  const [school, setSchool] = useState<IntroOption>(schoolOptions.find((s) => s.id === 'school-german')!);
  const introAr = [
    nameAr ? `أَنَا ${nameAr}.` : 'أَنَا ________.', age.ar, grade.ar, hobby.ar, school.ar,
    'أَنَا أَتَعَلَّمُ اللُّغَةَ الْأَلْمَانِيَّةَ.',
  ];
  const introDe = [
    nameDe ? `Ich heiße ${nameDe}.` : 'Ich heiße ________.', age.de, grade.de, hobby.de, school.de,
    'Ich lerne Deutsch.',
  ];

  function checkDictation() {
    if (writings.every((w) => !w.trim())) {
      setDictMsg(ar ? 'اكتبوا الجملة أولًا، ثم تحققوا.' : 'Schreibt zuerst den Satz, dann prüft.');
      return;
    }
    setDictMsg(''); setRevealed(true);
    const signature = `${dictItem.level}-${dictItem.index}:${writings.join('|')}`;
    if (signature === dictChecked) return;
    setDictChecked(signature);
    const anyCorrect = writings.some((w) => normalize(w) === normalize(dictItem.sentenceAr));
    record(`dictation-${dictItem.level}-${dictItem.index}`, anyCorrect);
  }
  function nextDictation() {
    setDictIndex(dictIndex >= 30 ? 1 : dictIndex + 1);
    setWritings(['', '', '']);
    setRevealed(false); setDictMsg(''); setDictChecked('');
  }
  const optionSelect = (
    label: string, value: IntroOption, options: IntroOption[], set: (o: IntroOption) => void,
  ) => (
    <label className="intro-field">{label}
      <select value={value.id} onChange={(e) => set(options.find((o) => o.id === e.target.value)!)}>
        {options.map((o) => <option key={o.id} value={o.id}>{ar ? o.ar : o.de}</option>)}
      </select>
    </label>
  );

  return (
    <article className="letters-page">
      {!embedded && <>
      <Link className="back-link" to="/#worlds">{ar ? '→' : '←'} {ar ? 'عودة إلى خريطة العوالم' : 'Zurück zur Weltenkarte'}</Link>
      <header className="letters-hero">
        <div>
          <p className="eyebrow">{ar ? 'مَحَطَّةُ الِاسْتِمَاع · HÖRSTATION' : 'مَحَطَّةُ الِاسْتِمَاع · Hörstation'}</p>
          <h1>{ar ? 'محطة الاستماع' : 'Hörstation'}</h1>
          <p>{ar
            ? 'عربية وألمانية، جملة بعد جملة: فريق الإملاء، قصة عطلة نهاية الأسبوع، وبطاقة التعريف بالنفس.'
            : 'Arabisch und Deutsch, Satz für Satz: Diktat-Team, Wochenendgeschichte und persönliche Vorstellung.'}</p>
          <p className="hint">{ar
            ? 'النصوص وترتيبها وربطها بملفات الصوت من بيانات الموقع القديم الأصلية، والتسجيلات متحقق من بصماتها مقابل الأرشيف.'
            : 'Texte, Reihenfolge und Audio-Zuordnung stammen aus den Originaldaten; die Aufnahmen sind per SHA-256 gegen das Archiv geprüft.'}</p>
        </div>
        <div className="progress-card" aria-live="polite">
          <strong>{dictDone} / 90</strong>
          <span>{ar ? 'جملة إملاء أنجزتها' : 'Diktatsätze geschafft'}</span>
          <progress max={90} value={dictDone} aria-label={ar ? 'تقدم الإملاء' : 'Diktatfortschritt'} />
        </div>
      </header>
      </>}

      {show('dictation') && <section className="activity" aria-labelledby="dictation-title">
        <p className="eyebrow">{ar ? 'لَعِبٌ جَمَاعِيّ · GEMEINSAM SCHREIBEN' : 'لَعِبٌ جَمَاعِيّ · Gemeinsam schreiben'}</p>
        <h2 id="dictation-title">{ar ? 'فَرِيقُ الْإِمْلَاءِ ✍️' : 'Diktat-Team ✍️'}</h2>
        <p className="activity__instruction">{ar
          ? 'ثلاثة أطفال في كل فريق؛ كل طفل يكتب الجملة. استمعوا جيدًا قبل الكتابة، ولن تظهر الكلمات الآن.'
          : 'Drei Kinder bilden ein Team. Hört gut zu, bevor ihr schreibt. Der Text bleibt zunächst verborgen.'}</p>
        <div className="sound-row" role="group" aria-label={ar ? 'مستوى التحدي' : 'Schwierigkeitsstufe'}>
          {(['easy', 'medium', 'hard'] as const).map((level) => (
            <button key={level} type="button" className="button button--quiet" aria-pressed={dictLevel === level}
              onClick={() => { setDictLevel(level); setDictIndex(1); setRevealed(false); setWritings(['', '', '']); setDictMsg(''); setDictChecked(''); }}>
              {level === 'easy' ? (ar ? 'سهل' : 'Leicht') : level === 'medium' ? (ar ? 'متوسط' : 'Mittel') : (ar ? 'صعب' : 'Schwer')}
            </button>
          ))}
          <label>{ar ? 'الجملة' : 'Satz'}
            <select value={dictIndex} onChange={(e) => { setDictIndex(Number(e.target.value)); setRevealed(false); setWritings(['', '', '']); setDictMsg(''); setDictChecked(''); }}>
              {Array.from({ length: 30 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1} / 30</option>)}
            </select>
          </label>
        </div>
        <p>👧 👦 👧 {ar ? 'ثلاثة أطفال · 3 Kinder دائمًا · 30 جملة في المستوى · 30 Sätze · كلمة لكل طفل · Ein Wort pro Kind'
          : '3 Kinder immer · 30 Sätze pro Stufe · Ein Wort pro Kind · ثلاثة أطفال'}</p>
        <div className="flag-stage">
          <p aria-hidden="true" style={{ fontSize: '2.6rem', margin: 0 }}>🎧</p>
          <strong>{ar ? 'استمعوا جيدًا قبل الكتابة' : 'Hört gut zu, bevor ihr schreibt'}</strong>
          <p>{ar ? 'اضغطوا الزر لسماع الجملة مُشَكَّلةً. لن تظهر الكلمات الآن.'
            : 'Hört den vollständig vokalisierten Satz. Der Text bleibt zunächst verborgen.'}</p>
          <LegacyAudioButton audioPath={dictItem.audioPath} text={dictItem.sentenceAr} lang="ar"
            label={ar ? 'استمع إلى الجملة' : 'Satz hören'} fallbackLabel={fallback} />
        </div>
        <div className="dictation-grid">
          {writings.map((value, i) => (
            <label key={i} className="intro-field">
              {ar ? `الطفل ${i + 1} يكتب هنا` : `Kind ${i + 1} schreibt hier`}
              <textarea lang="ar" dir="rtl" rows={2} value={value}
                onChange={(e) => setWritings(writings.map((w, j) => (j === i ? e.target.value : w)))} />
            </label>
          ))}
        </div>
        <div className="sound-row">
          <button type="button" className="button button--primary" onClick={checkDictation}>
            {ar ? 'أظهر الجملة وتحقق' : 'Satz zeigen und prüfen'}
          </button>
          <button type="button" className="button button--quiet" onClick={nextDictation}>
            {ar ? 'الجملة التالية ←' : 'Nächster Satz →'}
          </button>
        </div>
        {dictMsg && <p aria-live="polite">{dictMsg}</p>}
        {revealed && (
          <div className="activity__feedback" aria-live="polite">
            <p lang="ar" dir="rtl" className="story-line">{dictItem.sentenceAr}</p>
            <p lang="de" dir="ltr">{dictItem.sentenceDe}</p>
            <strong>{writings.some((w) => normalize(w) === normalize(dictItem.sentenceAr))
              ? (ar ? 'رائع، أحسنت! ⭐' : 'Sehr gut! ⭐')
              : (ar ? 'محاولة جميلة! قارنوا كتابتكم بالجملة وحاولوا مرة أخرى.' : 'Schöner Versuch! Vergleicht eure Schreibweise mit dem Satz.')}</strong>
          </div>
        )}
      </section>}

      {show('weekend') && <section className="activity" aria-labelledby="weekend-title">
        <p className="eyebrow">{ar ? 'عُطْلَةُ نِهَايَةِ الْأُسْبُوعِ · WOCHENENDE' : 'عُطْلَةُ نِهَايَةِ الْأُسْبُوعِ · Wochenende'}</p>
        <h2 id="weekend-title" lang="ar" dir="rtl">مَاذَا فَعَلْتَ فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ؟</h2>
        <p className="activity__instruction">{ar
          ? 'اِخْتَرِ الْجُمَلَ الَّتِي تَصِفُ عُطْلَتَكَ، وَاسْتَمِعْ إِلَيْهَا بِاللُّغَتَيْنِ الْعَرَبِيَّةِ وَالْأَلْمَانِيَّةِ.'
          : 'Wähle die Sätze, die dein Wochenende beschreiben, und höre sie auf Arabisch und Deutsch.'}</p>
        <div className="sound-row" role="group" aria-label={ar ? 'صفحات العطلة' : 'Wochenendseiten'}>
          {categories.map((c, i) => (
            <button key={c} type="button" className="button button--quiet" aria-pressed={category === c}
              onClick={() => setCategory(c)}>
              {i + 1} / {categories.length} · {c}
            </button>
          ))}
        </div>
        <p><strong>{categories.indexOf(category) + 1} / {categories.length}</strong>
          {' · '}{ar ? `${categories.indexOf(category) + 1} من ${categories.length} صفحات · اسحب بإصبعك أو استخدم الأزرار للتنقل بين الصفحات`
            : `Seite ${categories.indexOf(category) + 1} von ${categories.length} · Wische oder nutze die Knöpfe`}</p>
        <div className="word-grid">
          {weekendSentences.filter((s) => s.categoryAr === category).map((s) => (
            <div key={s.id} className="word-card sentence-card">
              <strong lang="ar" dir="rtl">{s.ar}</strong>
              <span lang="de" dir="ltr">{s.de}</span>
              <div className="sound-row">
                <LegacyAudioButton audioPath={s.audioAr} text={s.ar} lang="ar"
                  label={ar ? 'بالعربية' : 'Arabisch'} fallbackLabel={fallback} />
                <LegacyAudioButton audioPath={s.audioDe} text={s.de} lang="de"
                  label={ar ? 'بالألمانية' : 'Deutsch'} fallbackLabel={fallback} />
              </div>
              <button type="button" className="button button--quiet" aria-pressed={chosenWeekend.includes(s.id)}
                onClick={() => setChosenWeekend(chosenWeekend.includes(s.id)
                  ? chosenWeekend.filter((id) => id !== s.id) : [...chosenWeekend, s.id])}>
                {chosenWeekend.includes(s.id) ? (ar ? '✓ في قصتي' : '✓ In meiner Geschichte') : (ar ? 'أضف إلى قصتي' : 'Zu meiner Geschichte')}
              </button>
            </div>
          ))}
        </div>
        <div className="story-text" aria-live="polite">
          <h3>{ar ? 'قِصَّتِي عَنْ عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ ✨' : 'Meine Geschichte vom Wochenende ✨'}
            {' '}· {chosenWeekend.length} {ar ? 'جمل' : 'Sätze'}</h3>
          {chosenWeekend.length === 0
            ? <p>{ar ? 'اختر جملًا وستظهر قصتك هنا.' : 'Wähle Sätze, dann erscheint deine Geschichte hier.'}</p>
            : chosenWeekend.map((id) => weekendSentences.find((s) => s.id === id)!).map((s) => (
              <div key={s.id}>
                <p lang="ar" dir="rtl" className="story-line">{s.ar}</p>
                <p lang="de" dir="ltr">{s.de}</p>
              </div>
            ))}
        </div>
      </section>}

      {show('intro') && <section className="activity" aria-labelledby="intro-title">
        <p className="eyebrow">{ar ? 'مَنْ أَنَا؟ وَمَاذَا أُحِبُّ؟ · WER BIN ICH?' : 'مَنْ أَنَا؟ · Wer bin ich?'}</p>
        <h2 id="intro-title">{ar ? 'من أنا؟ وماذا أحب؟' : 'Wer bin ich und was mag ich?'}</h2>
        <p className="activity__instruction">{ar
          ? 'تَعَرَّفْ عَلَى نَفْسِكَ! أَجِبْ عَنِ الْأَسْئِلَةِ، وَاخْتَرِ الْجُمَلَ الَّتِي تُعَبِّرُ عَنْكَ، ثُمَّ اسْتَمِعْ إِلَى نَصِّكَ الشَّخْصِيِّ. الاسم يبقى في هذه الصفحة فقط ولا يُحفظ ولا يُرسل.'
          : 'Stelle dich vor! Beantworte die Fragen und höre dann deinen persönlichen Text. Dein Name bleibt nur auf dieser Seite und wird nicht gespeichert.'}</p>
        <ol className="journey" aria-label={ar ? 'خطوات من أنا' : 'Schritte'}>
          {[ar ? '١. مَا اسْمُكَ؟' : '1. Wie heißt du?', ar ? '٢. كم عمرك؟' : '2. Wie alt bist du?',
            ar ? '٣. في أي صف؟' : '3. Welche Klasse?', ar ? '٤. ماذا تحب؟' : '4. Was magst du?',
            ar ? '٥. في المدرسة؟' : '5. In der Schule?'].map((step) => <li key={step}>{step}</li>)}
        </ol>
        <p>{ar ? 'الْخُطْوَةُ 1 مِنْ 5 · Schritt 1 von 5 — املأ الخطوات الخمس ثم استمع إلى بطاقتك.'
          : 'Schritt 1 von 5 · الْخُطْوَةُ 1 مِنْ 5 — Fülle die fünf Schritte aus und höre deine Karte.'}</p>
        <div className="dictation-grid">
          <label className="intro-field">{ar ? 'اُكْتُبِ اسْمَكَ بِالْعَرَبِيَّةِ · الاسم بالعربية' : 'Dein Name auf Arabisch'}
            <input lang="ar" dir="rtl" value={nameAr} onChange={(e) => setNameAr(e.target.value)} autoComplete="off" />
          </label>
          <label className="intro-field">{ar ? 'اكتب اسمك بالألمانية' : 'Dein Name auf Deutsch'}
            <input lang="de" dir="ltr" value={nameDe} onChange={(e) => setNameDe(e.target.value)} autoComplete="off" />
          </label>
          {optionSelect(ar ? 'كم عمرك؟ · Wie alt bist du?' : 'Wie alt bist du? · كم عمرك؟', age, ageOptions, setAge)}
          {optionSelect(ar ? 'في أي صف أنت؟ · Welche Klasse?' : 'Welche Klasse? · في أي صف؟', grade, gradeOptions, setGrade)}
          {optionSelect(ar ? 'ماذا تحب؟ · Was magst du?' : 'Was magst du? · ماذا تحب؟', hobby, hobbyOptions, setHobby)}
          {optionSelect(ar ? 'ماذا تحب في المدرسة؟ · In der Schule?' : 'In der Schule? · في المدرسة؟', school, schoolOptions, setSchool)}
        </div>
        <div className="story-text" aria-live="polite">
          <h3>{ar ? 'بِطَاقَتِي الشَّخْصِيَّةُ ✨ · Meine persönliche Vorstellung' : 'Meine persönliche Vorstellung ✨ · بِطَاقَتِي الشَّخْصِيَّةُ'}</h3>
          {introAr.map((line) => <p key={line} lang="ar" dir="rtl" className="story-line">{line}</p>)}
          {introDe.map((line) => <p key={line} lang="de" dir="ltr">{line}</p>)}
          <div className="sound-row">
            <LegacyAudioButton audioPath=""
              text={introAr.join(' ')} lang="ar"
              label={ar ? 'استمع إلى بطاقتي كاملة بالعربية' : 'Meine ganze Vorstellung auf Arabisch hören'}
              fallbackLabel={ar ? 'بصوت الجهاز، لأن اسمك الشخصي لا يوجد في التسجيل الأصلي' : 'Gerätestimme, weil dein Name nicht in der Originalaufnahme ist'} />
            <LegacyAudioButton audioPath=""
              text={introDe.join(' ')} lang="de"
              label={ar ? 'استمع إلى بطاقتي كاملة بالألمانية' : 'Meine ganze Vorstellung auf Deutsch hören'}
              fallbackLabel={ar ? 'بصوت الجهاز، لأن اسمك الشخصي لا يوجد في التسجيل الأصلي' : 'Gerätestimme, weil dein Name nicht in der Originalaufnahme ist'} />
          </div>
          <p className="hint">{ar
            ? 'بلا صورة وبلا حساب: البطاقة تعيش في جلستك الحالية فقط.'
            : 'Ohne Foto und ohne Konto: Die Karte lebt nur in deiner aktuellen Sitzung.'}</p>
        </div>
      </section>}
    </article>
  );
}
