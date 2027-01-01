import { useEffect, useRef, useState } from 'react';
import type { Letter } from '../data/letters';

// Letters that had an uploaded video on the legacy site (ب ت ث ج ح خ د ذ ر).
// The original video bytes are external (CloudFront) with undocumented
// rights, so they are NOT published here. This player occupies the same
// place in the letter lesson with an original animated equivalent; when
// ownership/licence is documented, `src` can carry the compressed,
// lazy-loaded original file with the same controls and transcript.
export const legacyVideoLetters = ['ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر'];

export function LetterVideo({ letter, ar, onPlayExample }: {
  letter: Letter; ar: boolean; onPlayExample: () => void;
}) {
  const hasLegacyVideo = legacyVideoLetters.includes(letter.glyph);
  const steps = [
    { glyph: letter.glyph, label: ar ? `حرف ${letter.nameAr}` : `Buchstabe ${letter.nameDe}` },
    { glyph: letter.forms[1]!, label: ar ? 'في أول الكلمة · Am Wortanfang' : 'Am Wortanfang · في أول الكلمة' },
    { glyph: letter.forms[2]!, label: ar ? 'في وسط الكلمة · In der Wortmitte' : 'In der Wortmitte · في وسط الكلمة' },
    { glyph: letter.forms[3]!, label: ar ? 'في آخر الكلمة · Am Wortende' : 'Am Wortende · في آخر الكلمة' },
    { glyph: letter.exampleAr, label: `${letter.exampleAr} — ${letter.exampleDe}` },
  ];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => { setStep(0); setPlaying(false); }, [letter.id]);
  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s >= steps.length - 1) { setPlaying(false); return s; }
        return s + 1;
      });
    }, 1400);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [playing, steps.length]);

  const current = steps[step]!;
  return (
    <section className="letter-video" aria-labelledby="letter-video-title">
      <h3 id="letter-video-title">{ar ? `🎬 الدرس المتحرك: ${letter.nameAr}` : `🎬 Animierte Lektion: ${letter.nameDe}`}</h3>
      <div className="letter-video__screen" role="img"
        aria-label={ar ? `شاشة درس حرف ${letter.nameAr}: ${current.label}` : `Lektionsbildschirm ${letter.nameDe}: ${current.label}`}>
        <span className="letter-video__glyph" key={`${letter.id}-${step}`} lang="ar" dir="rtl" aria-hidden="true">{current.glyph}</span>
        <span className="letter-video__caption" aria-live="polite">{current.label}</span>
        <span className="letter-video__dots" aria-hidden="true">
          {steps.map((_, i) => <i key={i} data-active={i <= step} />)}
        </span>
      </div>
      <div className="sound-row">
        <button type="button" className="button button--primary" aria-pressed={playing}
          onClick={() => { if (step >= steps.length - 1 && !playing) setStep(0); setPlaying(!playing); }}>
          {playing ? (ar ? '⏸ إيقاف مؤقت' : '⏸ Pause') : (ar ? '▶ تشغيل الدرس' : '▶ Lektion abspielen')}
        </button>
        <button type="button" className="button button--secondary" onClick={onPlayExample}>
          🔊 {ar ? `اسمع «${letter.exampleAr}»` : `„${letter.exampleAr}“ hören`}
        </button>
        <button type="button" className="button button--quiet"
          onClick={() => { setPlaying(false); setStep(0); }}>
          {ar ? '↺ من البداية' : '↺ Von vorn'}
        </button>
      </div>
      <p className="hint">
        {hasLegacyVideo
          ? (ar
            ? 'كان لهذا الحرف فيديو في الموقع القديم؛ هذا درس متحرك أصلي في موضعه نفسه حتى يكتمل توثيق حقوق الفيديو الأصلي.'
            : 'Für diesen Buchstaben gab es im alten Angebot ein Video; dies ist eine originale animierte Lektion an derselben Stelle, bis die Rechte am Originalvideo dokumentiert sind.')
          : (ar
            ? 'لم يكن لهذا الحرف فيديو في الموقع القديم، فهذا درس متحرك أصلي بنفس الأسلوب.'
            : 'Für diesen Buchstaben gab es im alten Angebot kein Video; dies ist eine originale animierte Lektion im selben Stil.')}
      </p>
      <details>
        <summary>{ar ? 'نص الدرس' : 'Text der Lektion'}</summary>
        <ol>{steps.map((s) => <li key={s.label}>{s.glyph} — {s.label}</li>)}</ol>
      </details>
    </section>
  );
}
