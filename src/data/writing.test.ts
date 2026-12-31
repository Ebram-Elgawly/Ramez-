import { describe, expect, it } from 'vitest';
import { guideOpacity, hasInk, nonConnecting, writingWords } from './writing';
import { letters } from './letters';

describe('writing data', () => {
  it('six non-connecting letters are exactly ا د ذ ر ز و', () => {
    expect(nonConnecting.map((l) => l.glyph).join('')).toBe('ادذرزو');
  });
  it('every letter has four forms; non-connecting initial equals isolated', () => {
    for (const l of letters) {
      expect(l.forms).toHaveLength(4);
      if (!l.connects) expect(l.forms[1]).toBe(l.forms[0]);
    }
  });
  it('guide fades by profile and copy words grow by profile', () => {
    expect(guideOpacity('discover')).toBeGreaterThan(guideOpacity('build'));
    expect(guideOpacity('explore')).toBe(0);
    expect(writingWords('discover').every((w) => [...w.ar].length <= 3)).toBe(true);
    expect(writingWords('explore').length).toBeGreaterThan(writingWords('discover').length);
  });
  it('hasInk needs a real stroke, not a tap', () => {
    expect(hasInk([])).toBe(false);
    expect(hasInk([{ color: '#000', points: [{ x: 0, y: 0 }] }])).toBe(false);
    expect(hasInk([{ color: '#000', points: [{ x: 0, y: 0 }, { x: 1, y: 1 }] }])).toBe(true);
  });
});
