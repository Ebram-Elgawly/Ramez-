import type { LevelId } from './content';
import { letters, type Letter } from './letters';
import { words, wordPool, type Word } from './words';

// Games World data. All playable content reuses verified material:
// - 28 letters + example words whose original recordings were transcribed
//   (each recording pronounces the example word, never the letter name).
// - 33 Words vocabulary (28 with verified audio, 5 school words without).
// - Sentence-building sentences are short authored MSA using that vocabulary;
//   they are NOT claimed as recovered legacy content.
// Legacy game concepts (animal letter games, word search, flag guessing)
// were inventoried in Phase A; flag/landmark/people images stay out of
// production until rights are verified (FINAL_FIX_LIST F10).

export interface GameMeta {
  id: string; glyph: string;
  title: { ar: string; de: string };
  description: { ar: string; de: string };
  objective: { ar: string; de: string };
  difficulty: { ar: string; de: string };
}
export const games: GameMeta[] = [
  { id: 'find', glyph: 'ب', title: { ar: 'ابحث عن الحرف', de: 'Finde den Buchstaben' },
    description: { ar: 'اعثر على الحرف المطلوب بين حروف كثيرة.', de: 'Finde den gesuchten Buchstaben unter vielen.' },
    objective: { ar: 'التعرف إلى الحروف العربية', de: 'Arabische Buchstaben erkennen' },
    difficulty: { ar: 'سهلة', de: 'Leicht' } },
  { id: 'puzzle', glyph: 'ك', title: { ar: 'لغز الكلمات', de: 'Worträtsel' },
    description: { ar: 'رتّب الحروف المبعثرة لتكوين الكلمة.', de: 'Ordne die Buchstaben zum richtigen Wort.' },
    objective: { ar: 'بناء الكلمات من حروفها', de: 'Wörter aus Buchstaben bauen' },
    difficulty: { ar: 'متوسطة', de: 'Mittel' } },
  { id: 'memory', glyph: '★', title: { ar: 'لعبة الذاكرة', de: 'Memory' },
    description: { ar: 'طابق كل كلمة عربية مع صورتها.', de: 'Ordne jedes arabische Wort seinem Bild zu.' },
    objective: { ar: 'ربط الكلمة بمعناها', de: 'Wort und Bedeutung verbinden' },
    difficulty: { ar: 'متوسطة', de: 'Mittel' } },
  { id: 'listen', glyph: '♪', title: { ar: 'اسمع واختار', de: 'Hören und fangen' },
    description: { ar: 'استمع إلى الكلمة الأصلية واخترها.', de: 'Höre das Originalwort und wähle es.' },
    objective: { ar: 'التمييز السمعي للكلمات', de: 'Wörter am Klang erkennen' },
    difficulty: { ar: 'سهلة', de: 'Leicht' } },
  { id: 'adventure', glyph: 'ج', title: { ar: 'مغامرة الحروف', de: 'Buchstaben-Abenteuer' },
    description: { ar: 'خمس محطات: حرف وكلمة واستماع.', de: 'Fünf Stationen: Buchstabe, Wort und Hören.' },
    objective: { ar: 'رحلة قصيرة تجمع المهارات', de: 'Kurze Reise durch alle Fähigkeiten' },
    difficulty: { ar: 'متدرجة', de: 'Wachsend' } },
  { id: 'sentence', glyph: 'ق', title: { ar: 'كوّن الجملة', de: 'Satz bauen' },
    description: { ar: 'رتّب الكلمات لتكوين جملة عربية.', de: 'Ordne die Wörter zu einem arabischen Satz.' },
    objective: { ar: 'ترتيب الجملة العربية', de: 'Arabischen Satzbau üben' },
    difficulty: { ar: 'أصعب', de: 'Anspruchsvoll' } },
];

/** Deterministic shuffle (seeded) so rounds are stable and testable. */
export function seededShuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let s = seed * 2654435761 % 4294967296;
  const next = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function findCount(level: LevelId): number {
  return level === 'discover' ? 6 : level === 'build' ? 9 : 12;
}
export function findChoices(target: Letter, count: number, seed: number): Letter[] {
  const others = seededShuffle(letters.filter((l) => l.id !== target.id), seed + target.id).slice(0, count - 1);
  return seededShuffle([target, ...others], seed * 3 + 7);
}

export function memoryPairCount(level: LevelId): number {
  return level === 'discover' ? 3 : level === 'build' ? 4 : 6;
}
export interface MemoryCard { key: string; pairId: string; kind: 'word' | 'emoji'; word: Word }
export function memoryDeck(level: LevelId, seed: number): MemoryCard[] {
  const pool = wordPool(level).filter((w, i, a) => a.findIndex((x) => x.emoji === w.emoji) === i);
  const picked = seededShuffle(pool, seed + 11).slice(0, memoryPairCount(level));
  const cards = picked.flatMap((word) => [
    { key: `${word.id}-word`, pairId: word.id, kind: 'word' as const, word },
    { key: `${word.id}-emoji`, pairId: word.id, kind: 'emoji' as const, word },
  ]);
  return seededShuffle(cards, seed * 5 + 3);
}

export interface Sentence { id: string; tokens: string[]; de: string; emoji: string }
export const sentences: Sentence[] = [
  { id: 's1', tokens: ['أنا', 'أحب', 'التفاح'], de: 'Ich mag Äpfel.', emoji: '🍎' },
  { id: 's2', tokens: ['الجمل', 'صديقنا', 'جمول'], de: 'Das Kamel ist unser Freund Jamal.', emoji: '🐪' },
  { id: 's3', tokens: ['أقرأ', 'الكتاب', 'كل', 'يوم'], de: 'Ich lese jeden Tag das Buch.', emoji: '📖' },
  { id: 's4', tokens: ['الشمس', 'تشرق', 'في', 'الصباح'], de: 'Die Sonne scheint am Morgen.', emoji: '☀️' },
  { id: 's5', tokens: ['السمك', 'يسبح', 'في', 'الماء'], de: 'Der Fisch schwimmt im Wasser.', emoji: '🐟' },
  { id: 's6', tokens: ['أكتب', 'بالقلم', 'في', 'الدفتر'], de: 'Ich schreibe mit dem Stift ins Heft.', emoji: '✏️' },
  { id: 's7', tokens: ['أنا', 'أتعلم', 'العربية', 'كل', 'يوم', 'مع', 'أصدقائي'], de: 'Ich lerne jeden Tag Arabisch mit meinen Freunden.', emoji: '⭐' },
  { id: 's8', tokens: ['في', 'المدرسة', 'أقرأ', 'الكتاب', 'وأكتب', 'بالقلم'], de: 'In der Schule lese ich das Buch und schreibe mit dem Stift.', emoji: '🎒' },
];
export function sentencePool(level: LevelId): Sentence[] {
  if (level === 'discover') return sentences.filter((s) => s.tokens.length <= 3);
  if (level === 'build') return sentences.filter((s) => s.tokens.length <= 4);
  return sentences;
}

export interface AdventureStep {
  kind: 'letter' | 'word-image' | 'listen-word' | 'meaning' | 'first-letter';
  letter: Letter; word: Word;
}
export function adventureSteps(seed: number): AdventureStep[] {
  const kinds: AdventureStep['kind'][] = ['letter', 'word-image', 'listen-word', 'meaning', 'first-letter'];
  return kinds.map((kind, i) => {
    const letter = letters[(seed * 5 + i * 6 + 1) % letters.length]!;
    const word = words.find((w) => w.id === `w${letter.id}`) ?? words[0]!;
    return { kind, letter, word };
  });
}
export { words };
