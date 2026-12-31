import type { LevelId } from './content';
import { letters } from './letters';
import { words, type Word } from './words';

// Writing World data. Letter forms/connection rules come from letters.ts
// (verified orthography: six non-connecting letters ا د ذ ر ز و connect to
// the previous letter but never to the following one). Copy-words reuse the
// verified Words vocabulary; audio exists only where a verified original
// recording pronounces exactly that word (28 words), never faked.
export const formLabels = [
  { ar: 'منفصل', de: 'Allein' },
  { ar: 'أول الكلمة', de: 'Am Anfang' },
  { ar: 'وسط الكلمة', de: 'In der Mitte' },
  { ar: 'آخر الكلمة', de: 'Am Ende' },
] as const;

export const nonConnecting = letters.filter((l) => !l.connects);

// Guide strength by profile: Discover traces over a strong guide, Build over
// a faint guide, Explore writes independently (guide only on request).
export function guideOpacity(level: LevelId): number {
  return level === 'discover' ? 0.35 : level === 'build' ? 0.16 : 0;
}

// Copy-word pool by profile: short familiar words first, longer later.
export function writingWords(level: LevelId): Word[] {
  const max = level === 'discover' ? 3 : level === 'build' ? 4 : 99;
  return words.filter((w) => [...w.ar].length <= max);
}

export interface Stroke { color: string; points: { x: number; y: number }[] }
export function hasInk(strokes: Stroke[]): boolean {
  return strokes.some((s) => s.points.length >= 2);
}
export const penColors = ['#0f766e', '#dc2626', '#2563eb', '#9333ea', '#111827'] as const;
