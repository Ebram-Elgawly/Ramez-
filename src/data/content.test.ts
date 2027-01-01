import { describe, expect, it } from 'vitest';
import { getWorld, levels, progression, worlds } from './content';

describe('RAMEZ Phase 1 content model', () => {
  it('keeps three ability-based levels for ages 6–10', () => {
    expect(levels.map((level) => level.id)).toEqual(['discover', 'build', 'explore']);
    expect(levels[0]?.age.ar).toContain('6');
    expect(levels[2]?.age.ar).toContain('10');
  });

  it('has unique real world routes with bilingual content', () => {
    const ids = worlds.map((world) => world.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const world of worlds) {
      expect(world.title.ar.length).toBeGreaterThan(0);
      expect(world.title.de.length).toBeGreaterThan(0);
      expect(world.activities.length).toBeGreaterThanOrEqual(3);
      expect(getWorld(world.id)).toBe(world);
    }
    expect(getWorld('missing')).toBeUndefined();
  });

  it('preserves the 11-stage learning progression', () => {
    expect(progression).toHaveLength(11);
    expect(progression[0]?.ar).toBe('الحروف');
    expect(progression[10]?.de).toBe('Verstehen');
  });
});
