import { useEffect, useState, type ReactNode } from 'react';
import type { LevelId, Locale } from '../data/content';

export type ActivityStatus = 'idle' | 'correct' | 'retry' | 'complete';
export interface Choice { id: string; label: ReactNode; ariaLabel: string }
export interface Progress { completed: string[]; discovered: string[]; correct: number; attempts: number }
const KEY = 'ramez-progress-v1';
const empty: Progress = { completed: [], discovered: [], correct: 0, attempts: 0 };

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const p = JSON.parse(raw) as Partial<Progress>;
    return {
      completed: Array.isArray(p.completed) ? p.completed.filter((x): x is string => typeof x === 'string') : [],
      discovered: Array.isArray(p.discovered) ? p.discovered.filter((x): x is string => typeof x === 'string') : [],
      correct: typeof p.correct === 'number' ? p.correct : 0,
      attempts: typeof p.attempts === 'number' ? p.attempts : 0,
    };
  } catch { return empty; }
}
export function saveProgress(p: Progress) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* session only */ } }
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  useEffect(() => saveProgress(progress), [progress]);
  const discover = (id: string) => setProgress((p) => p.discovered.includes(id) ? p : { ...p, discovered: [...p.discovered, id] });
  const record = (activityId: string, correct: boolean) => setProgress((p) => ({
    ...p, attempts: p.attempts + 1, correct: p.correct + (correct ? 1 : 0),
    completed: correct && !p.completed.includes(activityId) ? [...p.completed, activityId] : p.completed,
  }));
  const reset = () => setProgress(empty);
  return { progress, discover, record, reset };
}

export function optionCount(level: LevelId) { return level === 'discover' ? 3 : level === 'build' ? 4 : 6; }

export function ActivityShell({ title, instruction, objective, children, locale }: {
  title: string; instruction: string; objective: string; children: ReactNode; locale: Locale;
}) {
  return <section className="activity" aria-label={title}>
    <p className="eyebrow">{objective}</p><h2>{title}</h2><p className="activity__instruction">{instruction}</p>
    {children}<span className="sr-only">{locale}</span>
  </section>;
}

export function ChoiceActivity({ choices, answerId, onResult, locale, hint }: {
  choices: Choice[]; answerId: string; onResult: (correct: boolean) => void; locale: Locale; hint: string;
}) {
  const [status, setStatus] = useState<ActivityStatus>('idle');
  const [picked, setPicked] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  useEffect(() => { setStatus('idle'); setPicked(null); setShowHint(false); }, [answerId]);
  const choose = (id: string) => {
    if (status === 'complete') return;
    const correct = id === answerId;
    setPicked(id); setStatus(correct ? 'complete' : 'retry'); onResult(correct);
  };
  return <div>
    <div className="choice-grid" role="group">
      {choices.map((c) => <button key={c.id} type="button" aria-label={c.ariaLabel}
        className="choice-button" data-state={picked === c.id ? (c.id === answerId ? 'correct' : 'retry') : undefined}
        onClick={() => choose(c.id)}>{c.label}</button>)}
    </div>
    <div className="activity__feedback" aria-live="polite">
      {status === 'complete' && <strong>{locale === 'ar' ? 'رائع، أحسنت! ⭐' : 'Sehr gut! ⭐'}</strong>}
      {status === 'retry' && <strong>{locale === 'ar' ? 'حاول مرة أخرى، أنت قريب.' : 'Kein Problem, versuch es noch einmal.'}</strong>}
    </div>
    <button type="button" className="button button--quiet" onClick={() => setShowHint(true)}>
      {locale === 'ar' ? 'أحتاج تلميحًا' : 'Ich brauche einen Tipp'}</button>
    {showHint && <p className="hint">{hint}</p>}
  </div>;
}
