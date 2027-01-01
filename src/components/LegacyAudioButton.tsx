import { useEffect, useRef, useState } from 'react';

// Plays the imported legacy recording when the asset file exists under
// public/assets/legacy/…; until the Git LFS bytes are vendored (see
// docs/planning/LEGACY_PARITY_BATCH1.md) it falls back to clearly labelled
// device speech so the activity stays usable in preview. The fallback is
// never presented as the original recording.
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

  function play() {
    setFailed(false);
    const audio = new Audio(audioPath);
    audioRef.current = audio;
    let settled = false;
    audio.addEventListener('error', () => { if (!settled) { settled = true; speak(); } }, { once: true });
    audio.play().then(() => { settled = true; setUsedFallback(false); }).catch(() => {
      if (!settled) { settled = true; speak(); }
    });
  }

  return (
    <span className="legacy-audio">
      <button type="button" className="button button--secondary" onClick={play}>🔊 {label}</button>
      {usedFallback && <small className="hint">{fallbackLabel}</small>}
      {failed && <small role="alert">{lang === 'ar' ? 'تعذر تشغيل الصوت الآن.' : 'Der Klang konnte nicht abgespielt werden.'}</small>}
    </span>
  );
}
