import { useEffect, useRef, useState } from 'react';
import { createProtectedAudio } from '../security/media';

// Original legacy recordings, SHA-256-verified against the archive manifest
// and transcoded to mono MP3 (stories 64 kbps, other speech 40 kbps) as
// lazy-loaded data modules under src/data/legacyAudio/… — see
// docs/planning/LEGACY_PARITY_BATCH2.md and the conversion manifest.
// Device speech remains only as a clearly labelled fallback for the one
// archive-missing file (Arabic self-intro name-prefix) or playback errors;
// it is never presented as the original recording.
const modules = import.meta.glob<{ default: string }>('../data/legacyAudio/**/*.ts');

export function LegacyAudioButton({ audioPath, text, lang, label, fallbackLabel }: {
  audioPath: string;
  text: string;
  lang: 'ar' | 'de';
  label: string;
  fallbackLabel: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => () => {
    audioRef.current?.pause();
    window.speechSynthesis?.cancel();
  }, []);

  function speak() {
    if (!('speechSynthesis' in window)) { setFailed(true); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'ar' ? 'ar-SA' : 'de-DE';
    utterance.rate = lang === 'ar' ? 0.82 : 0.92;
    window.speechSynthesis.speak(utterance);
    setUsedFallback(true);
  }

  async function play() {
    setFailed(false);
    const key = `../data/legacyAudio/${audioPath.replace('/assets/legacy/audio/', '').replace(/\.mp3$/, '.ts')}`;
    const load = modules[key];
    if (!load) { speak(); return; }
    try {
      const mod = await load();
      audioRef.current?.pause();
      const audio = createProtectedAudio(mod.default);
      audioRef.current = audio;
      await audio.play();
      setUsedFallback(false);
    } catch { speak(); }
  }

  return (
    <span className="legacy-audio">
      <button type="button" className="button button--secondary" onClick={() => void play()}>🔊 {label}</button>
      {usedFallback && <small className="hint">{fallbackLabel}</small>}
      {failed && <small role="alert">{lang === 'ar' ? 'تعذر تشغيل الصوت الآن.' : 'Der Klang konnte nicht abgespielt werden.'}</small>}
    </span>
  );
}
