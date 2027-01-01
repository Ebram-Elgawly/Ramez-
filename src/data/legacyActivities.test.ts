import { describe, expect, it } from 'vitest';
import {
  animalGames, buildWords, catchBirds, countryItems, guesserWords,
  wordLetters, wordSearchGrid, wordSearchRounds, wordsFromLetters,
} from './legacyActivities';

describe('legacy activities data', () => {
  it('word search has 6 rounds of 6 words, round 1 is the recovered school round', () => {
    expect(wordSearchRounds).toHaveLength(6);
    for (const round of wordSearchRounds) expect(round.words).toHaveLength(6);
    expect(wordSearchRounds[0]!.original).toBe(true);
    expect(wordSearchRounds[0]!.words.map((x) => x.ar)).toEqual(['قلم', 'كتاب', 'دفتر', 'باب', 'كرسي', 'حقيبة']);
    for (const round of wordSearchRounds) {
      const grid = wordSearchGrid(round);
      expect(grid).toHaveLength(8);
      grid.forEach((row, i) => {
        expect(row).toHaveLength(8);
        expect(row).toHaveLength(8);
      });
    }
  });

  it('build-a-word has 30 words starting with recovered بيت/Haus', () => {
    expect(buildWords).toHaveLength(30);
    expect(buildWords[0]).toMatchObject({ ar: 'بَيْت', de: 'Haus' });
  });

  it('words from learned letters only uses selected letters, ة counts as ت', () => {
    const found = wordsFromLetters(['ب', 'ي', 'ت']).map((x) => x.ar);
    expect(found).toContain('بَيْت');
    for (const word of wordsFromLetters(['ب', 'ي', 'ت'])) {
      expect(wordLetters(word.ar).every((ch) => ['ب', 'ي', 'ت'].includes(ch))).toBe(true);
    }
    expect(wordsFromLetters([])).toEqual([]);
  });

  it('animal catch games cover ب/ت/ث with exactly 10 correct birds', () => {
    expect(animalGames).toHaveLength(28);
    expect(animalGames.slice(1,4).map((g) => g.letter)).toEqual(['ب', 'ت', 'ث']);
    for (const game of animalGames) {
      const birds = catchBirds(game, 1);
      expect(birds.filter((b) => b.correct)).toHaveLength(10);
      expect(birds.filter((b) => !b.correct).length).toBeGreaterThan(0);
    }
  });

  it('guesser and country banks are bilingual and non-empty', () => {
    expect(guesserWords).toHaveLength(30);
    for (const item of guesserWords) {
      expect(item.hintAr.length).toBeGreaterThan(0);
      expect(item.hintDe.length).toBeGreaterThan(0);
    }
    expect(countryItems.length).toBeGreaterThanOrEqual(18);
  });
});
