import { describe, expect, it } from 'vitest';
import { letters } from './letters';
import { optionCount } from '../learning/engine';
describe('letters', () => {
  it('has 28 ordered letters and six non-connectors', () => {
    expect(letters).toHaveLength(28);
    expect(letters.map((l) => l.glyph).join('')).toBe('ابتثجحخدذرزسشصضطظعغفقكلمنهوي');
    expect(letters.filter((l) => !l.connects).map((l) => l.glyph)).toEqual(['ا','د','ذ','ر','ز','و']);
    expect(letters.every((l) => l.forms.length === 4)).toBe(true);
  });
  it('adapts option count by profile', () => {
    expect(optionCount('discover')).toBe(3); expect(optionCount('build')).toBe(4); expect(optionCount('explore')).toBe(6);
  });
});
