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
  it('example audio words start with their letter (Alif recording says أسد, not ألف)', () => {
    expect(letters[0]!.exampleAr).toBe('أسد');
    for (const l of letters) {
      const first = l.exampleAr[0]!.replace(/[أإآ]/, 'ا');
      expect(first, `${l.glyph} ${l.exampleAr}`).toBe(l.glyph);
    }
    expect(letters.map((l) => l.exampleAr)).toEqual(['أسد','بيت','تفاح','ثعلب','جمل','حصان','خبز','دب','ذهب','رمان','زهرة','سمك','شمس','صقر','ضفدع','طائر','ظرف','عين','غراب','فيل','قمر','كتاب','ليمون','موز','نجم','هلال','وردة','يد']);
  });
  it('adapts option count by profile', () => {
    expect(optionCount('discover')).toBe(3); expect(optionCount('build')).toBe(4); expect(optionCount('explore')).toBe(6);
  });
});
