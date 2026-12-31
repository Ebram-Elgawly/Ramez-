import { describe, expect, it } from 'vitest';
import { audioWords, missingLetter, wordChoices, wordPool, words } from './words';

describe('words data', () => {
  it('has 33 unique verified words, 28 with original audio, 5 school without', () => {
    expect(words).toHaveLength(33);
    expect(new Set(words.map((w) => w.id)).size).toBe(33);
    expect(new Set(words.map((w) => w.ar)).size).toBe(33);
    expect(audioWords).toHaveLength(28);
    expect(words.filter((w) => !w.audio).map((w) => w.ar)).toEqual(['قلم', 'دفتر', 'باب', 'كرسي', 'حقيبة']);
    for (const w of words) {
      expect(w.de.length).toBeGreaterThan(1);
      expect(w.sentenceAr).toContain(w.ar);
      expect(w.sentenceDe.length).toBeGreaterThan(5);
    }
  });
  it('profile pools grow with difficulty', () => {
    expect(wordPool('discover').every((w) => [...w.ar].length <= 3)).toBe(true);
    expect(wordPool('build').length).toBeGreaterThan(wordPool('discover').length);
    expect(wordPool('explore')).toHaveLength(33);
  });
  it('choices include target once and never duplicate emoji', () => {
    for (const w of words) {
      const c = wordChoices(w, 6);
      expect(c.filter((x) => x.id === w.id)).toHaveLength(1);
      expect(new Set(c.map((x) => x.emoji)).size).toBe(c.length);
    }
  });
  it('missing letter hides exactly one real letter', () => {
    for (const w of words) {
      const m = missingLetter(w);
      expect([...w.ar][m.index]).toBe(m.missing);
      expect(m.shown).toContain('ـ');
    }
  });
});
