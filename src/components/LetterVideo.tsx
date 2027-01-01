import { useEffect, useRef, useState } from 'react';
import type { Letter } from '../data/letters';

// Letters that had an uploaded video on the legacy site (ب ت ث ج ح خ د ذ ر).
// On 2027-01-01 Ramez confirmed explicitly: «الفيديوهات التسعة بتاعتي
// وأنا رفعتها، انشرها». The nine originals were SHA-256-verified against
// tamerramez1/RAMEZ-legacy-recovery, mapped to letters from their title
// frames, compressed, and stored as lazy base64 modules (the GitHub
// snapshot connector is UTF-8 only). A video module is imported only when
// the child presses play; see docs/planning/LEGACY_VIDEOS.md.
export const legacyVideoLetters = ['ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر'];

const videoLoaders: Record<string, () => Promise<{ default: string }>> = {
  'ب': () => import('../data/legacyVideos/ba'),
  'ت': () => import('../data/legacyVideos/ta'),
  'ث': () => import('../data/legacyVideos/tha'),
  'ج': () => import('../data/legacyVideos/jeem'),
  'ح': () => import('../data/legacyVideos/ha'),
  'خ': () => import('../data/legacyVideos/kha'),
  'د': () => import('../data/legacyVideos/dal'),
  'ذ': () => import('../data/legacyVideos/dhal'),
  'ر': () => import('../data/legacyVideos/ra'),
};
const posterLoaders: Record<string, () => Promise<{ default: string }>> = {
  'ب': () => import('../data/legacyVideos/poster-ba'),
  'ت': () => import('../data/legacyVideos/poster-ta'),
  'ث': () => import('../data/legacyVideos/poster-tha'),
  'ج': () => import('../data/legacyVideos/poster-jeem'),
  'ح': () => import('../data/legacyVideos/poster-ha'),
  'خ': () => import('../data/legacyVideos/poster-kha'),
  'د': () => import('../data/legacyVideos/poster-dal'),
  'ذ': () => import('../data/legacyVideos/poster-dhal'),
  'ر': () => import('../data/legacyVideos/poster-ra'),
};

function base64ToBlobUrl(base64: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
}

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
  const [poster, setPoster] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loadingVideo, setLoadingVideo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const timer = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setStep(0); setPlaying(false); setPoster(null); setVideoError(false);
    setVideoUrl((old) => { if (old) URL.revokeObjectURL(old); return null; });
    if (!hasLegacyVideo) return;
    let cancelled = false;
    posterLoaders[letter.glyph]!()
      .then((mod) => { if (!cancelled) setPoster(mod.default); })
      .catch(() => { /* poster is decorative; play button still works */ });
    return () => { cancelled = true; };
  }, [letter.id, letter.glyph, hasLegacyVideo]);

  useEffect(() => () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
  }, [videoUrl]);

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

  async function playLegacyVideo() {
    if (videoUrl) { void videoRef.current?.play(); return; }
    setLoadingVideo(true); setVideoError(false);
    try {
      const mod = await videoLoaders[letter.glyph]!();
      setVideoUrl(base64ToBlobUrl(mod.default));
    } catch {
      setVideoError(true);
    } finally {
      setLoadingVideo(false);
    }
  }

  const current = steps[step]!;
  return (
    <section className="letter-video" aria-labelledby="letter-video-title">
      <h3 id="letter-video-title">{ar ? `🎬 الدرس المتحرك: ${letter.nameAr}` : `🎬 Animierte Lektion: ${letter.nameDe}`}</h3>
      {hasLegacyVideo ? (
        <>
          <div className="letter-video__screen letter-video__screen--video">
            {videoUrl ? (
              <video ref={videoRef} className="letter-video__player" src={videoUrl}
                poster={poster ?? undefined} controls autoPlay playsInline preload="none"
                controlsList="nodownload noplaybackrate" disablePictureInPicture disableRemotePlayback
                draggable={false} onContextMenu={(e) => e.preventDefault()}
                aria-label={ar ? `فيديو قصة حرف ${letter.nameAr} من الموقع القديم` : `Video zur Geschichte des Buchstabens ${letter.nameDe} aus dem alten Angebot`}
                data-letter={letter.glyph} />
            ) : (
              <>
                {poster && <img className="letter-video__poster" src={poster} alt="" draggable={false} onContextMenu={(e) => e.preventDefault()} />}
                <span className="letter-video__caption">
                  {ar ? `فيديو قصة حرف ${letter.nameAr}` : `Video: Geschichte des Buchstabens ${letter.nameDe}`}
                </span>
              </>
            )}
          </div>
          <div className="sound-row">
            {!videoUrl && (
              <button type="button" className="button button--primary" disabled={loadingVideo}
                onClick={() => void playLegacyVideo()}>
                {loadingVideo
                  ? (ar ? '⏳ جارٍ تحميل الفيديو…' : '⏳ Video wird geladen…')
                  : (ar ? `▶ تشغيل فيديو حرف ${letter.nameAr}` : `▶ Video ${letter.nameDe} abspielen`)}
              </button>
            )}
            <button type="button" className="button button--secondary" onClick={onPlayExample}>
              🔊 {ar ? `اسمع «${letter.exampleAr}»` : `„${letter.exampleAr}“ hören`}
            </button>
          </div>
          {videoError && <p role="alert">{ar ? 'تعذر تحميل الفيديو الآن. جرّب مرة أخرى.' : 'Das Video konnte nicht geladen werden. Bitte erneut versuchen.'}</p>}
          <p className="hint">
            {ar
              ? 'هذا هو فيديو الحرف الأصلي من الموقع القديم، ويُحمَّل فقط عندما تضغط زر التشغيل.'
              : 'Dies ist das originale Buchstaben-Video aus dem alten Angebot; es wird erst geladen, wenn du auf Abspielen tippst.'}
          </p>
        </>
      ) : (
        <>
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
            {ar
              ? 'لم يكن لهذا الحرف فيديو في الموقع القديم، فهذا درس متحرك أصلي بنفس الأسلوب.'
              : 'Für diesen Buchstaben gab es im alten Angebot kein Video; dies ist eine originale animierte Lektion im selben Stil.'}
          </p>
        </>
      )}
      <details>
        <summary>{ar ? 'نص الدرس' : 'Text der Lektion'}</summary>
        <ol>{steps.map((s) => <li key={s.label}>{s.glyph} — {s.label}</li>)}</ol>
        {hasLegacyVideo && (
          <p>{ar
            ? `الفيديو يحكي قصة حرف ${letter.nameAr} بالعربية المشكّلة مع ترجمة مكتوبة على الشاشة.`
            : `Das Video erzählt die Geschichte des Buchstabens ${letter.nameDe} auf vokalisiertem Arabisch mit Untertiteln im Bild.`}</p>
        )}
      </details>
    </section>
  );
}
