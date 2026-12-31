import { describe, expect, it } from 'vitest';
import { challengeRounds, harakat, letterById, similarPairs, soundChoices } from './sounds';
import { letters } from './letters';

describe('sounds data', () => {
  it('similar pairs reference real distinct letters', () => {
    for (const [a, b] of similarPairs) {
      expect(a).not.toBe(b);
      expect(letters.some((l) => l.id === a)).toBe(true);
      expect(letters.some((l) => l.id === b)).toBe(true);
    }
  });
  it('choices include target once and prefer similar distractors', () => {
    const seen = soundChoices(letterById(12), 4); // س, similar ص
    expect(seen.filter((l) => l.id === 12)).toHaveLength(1);
    expect(seen.some((l) => l.id === 14)).toBe(true);
    expect(new Set(seen.map((l) => l.id)).size).toBe(4);
  });
  it('harakat lab covers six marks with syllables', () => {
    expect(harakat).toHaveLength(6);
    expect(harakat.map((h) => h.id)).toContain('shadda');
  });
  it('challenge has five rounds', () => {
    expect(challengeRounds).toHaveLength(5);
  });
});
