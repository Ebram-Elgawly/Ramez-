import { describe, expect, it } from 'vitest';
import { countLetter, stories } from './stories';
import { ageOptions, dictationItems, gradeOptions, hobbyOptions, schoolOptions, weekendSentences } from './listening';

describe('legacy stories', () => {
  it('has all 28 recovered story texts with archive audio mapping', () => {
    expect(stories).toHaveLength(28);
    expect(new Set(stories.map((s) => s.letter)).size).toBe(28);
    for (const story of stories) {
      expect(story.lines.length).toBeGreaterThanOrEqual(3);
      expect(story.archivePath).toContain('audio/stories/story-');
      expect(story.sha256).toMatch(/^[0-9a-f]{64}$/);
      expect(countLetter(story)).toBeGreaterThan(0);
    }
  });
});

describe('legacy listening banks', () => {
  it('has 90 dictation slots, 33 weekend pairs and full self-intro option sets', () => {
    expect(dictationItems).toHaveLength(90);
    for (const level of ['easy', 'medium', 'hard'] as const) {
      expect(dictationItems.filter((d) => d.level === level)).toHaveLength(30);
    }
    expect(weekendSentences).toHaveLength(33);
    expect(new Set(weekendSentences.map((s) => s.categoryAr)).size).toBe(5);
    expect(ageOptions).toHaveLength(11);
    expect(gradeOptions).toHaveLength(10);
    expect(hobbyOptions).toHaveLength(21);
    expect(schoolOptions).toHaveLength(21);
  });
});
