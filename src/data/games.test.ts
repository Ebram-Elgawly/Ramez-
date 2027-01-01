import { describe, expect, it } from 'vitest';
import { adventureSteps, findChoices, findCount, games, memoryDeck, memoryPairCount, seededShuffle, sentencePool, sentences } from './games';
import { letters } from './letters';

describe('games data', () => {
  it('six games with bilingual titles/objectives', () => {
    expect(games).toHaveLength(6);
    for (const g of games) { expect(g.title.ar).toBeTruthy(); expect(g.title.de).toBeTruthy(); }
  });
  it('find-the-letter choices contain target once and grow by profile', () => {
    for (const level of ['discover', 'build', 'explore'] as const) {
      const c = findChoices(letters[1]!, findCount(level), 0);
      expect(c).toHaveLength(findCount(level));
      expect(c.filter((l) => l.id === 2)).toHaveLength(1);
      expect(new Set(c.map((l) => l.id)).size).toBe(c.length);
    }
    expect(findCount('discover')).toBeLessThan(findCount('explore'));
  });
  it('memory deck pairs word+emoji, unique emoji, grows by profile', () => {
    for (const level of ['discover', 'build', 'explore'] as const) {
      const deck = memoryDeck(level, 0);
      expect(deck).toHaveLength(memoryPairCount(level) * 2);
      const byPair = new Map<string, number>();
      deck.forEach((c) => byPair.set(c.pairId, (byPair.get(c.pairId) ?? 0) + 1));
      expect([...byPair.values()].every((n) => n === 2)).toBe(true);
      const emojis = deck.filter((c) => c.kind === 'emoji').map((c) => c.word.emoji);
      expect(new Set(emojis).size).toBe(emojis.length);
    }
  });
  it('sentences grow by profile and tokens are non-empty Arabic', () => {
    expect(sentencePool('discover').every((s) => s.tokens.length <= 3)).toBe(true);
    expect(sentencePool('explore').length).toBe(sentences.length);
    for (const s of sentences) expect(s.tokens.join(' ')).toMatch(/[\u0600-\u06FF]/);
  });
  it('adventure has 5 steps, listen step word has verified audio', () => {
    const steps = adventureSteps(0);
    expect(steps).toHaveLength(5);
    expect(steps[2]!.word.audio).toBeTruthy();
  });
  it('seeded shuffle is deterministic and a permutation', () => {
    const a = seededShuffle([1, 2, 3, 4, 5], 42);
    expect(a).toEqual(seededShuffle([1, 2, 3, 4, 5], 42));
    expect([...a].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});
