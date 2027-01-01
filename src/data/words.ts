import { letters } from './letters';
import type { LevelId } from './content';

// Vocabulary provenance (verified, not invented):
// - 28 words are the original example words whose recovered recordings were
//   transcribed in the full interactive audit: each recording pronounces
//   exactly this word, so audio is reused via the letter's exampleAudio.
// - 5 extra school words (قلم، دفتر، باب، كرسي، حقيبة) come from the recovered
//   original word-search round 1 (School) in CONTENT_INVENTORY.md. No verified
//   isolated recording exists for them, so they carry NO audio button.
// - Emoji are visual supports only, not claimed as original illustrations
//   (see FINAL_FIX_LIST F7).
export type WordCategory = 'animals' | 'food' | 'nature' | 'home' | 'school' | 'body';
export interface Word {
  id: string; ar: string; de: string; category: WordCategory; emoji: string;
  sentenceAr: string; sentenceDe: string;
  audio?: () => Promise<{ default: string }>;
}
export const categories: { id: WordCategory | 'all'; ar: string; de: string }[] = [
  { id: 'all', ar: 'الكل', de: 'Alle' },
  { id: 'animals', ar: 'الحيوانات', de: 'Tiere' },
  { id: 'food', ar: 'الطعام', de: 'Essen' },
  { id: 'nature', ar: 'الطبيعة', de: 'Natur' },
  { id: 'home', ar: 'البيت', de: 'Zuhause' },
  { id: 'school', ar: 'المدرسة', de: 'Schule' },
  { id: 'body', ar: 'الجسم', de: 'Körper' },
];
// [letterId, category, emoji, sentenceAr, sentenceDe]
const meta: [number, WordCategory, string, string, string][] = [
  [1, 'animals', '🦁', 'الأسد قوي.', 'Der Löwe ist stark.'],
  [2, 'home', '🏠', 'بيتي قريب من المدرسة.', 'Mein Haus ist nah an der Schule.'],
  [3, 'food', '🍎', 'أحب التفاح الأحمر.', 'Ich mag rote Äpfel.'],
  [4, 'animals', '🦊', 'الثعلب سريع.', 'Der Fuchs ist schnell.'],
  [5, 'animals', '🐪', 'الجمل صديقنا جمول.', 'Das Kamel ist unser Freund Jamal.'],
  [6, 'animals', '🐴', 'الحصان يجري بسرعة.', 'Das Pferd läuft schnell.'],
  [7, 'food', '🍞', 'آكل الخبز في الصباح.', 'Ich esse morgens Brot.'],
  [8, 'animals', '🐻', 'الدب كبير.', 'Der Bär ist groß.'],
  [9, 'nature', '🪙', 'الذهب يلمع.', 'Gold glänzt.'],
  [10, 'food', '🍎', 'الرمان أحمر وحلو.', 'Der Granatapfel ist rot und süß.'],
  [11, 'nature', '🌸', 'الزهرة جميلة.', 'Die Blume ist schön.'],
  [12, 'animals', '🐟', 'السمك يسبح في الماء.', 'Der Fisch schwimmt im Wasser.'],
  [13, 'nature', '☀️', 'الشمس تشرق في الصباح.', 'Die Sonne scheint am Morgen.'],
  [14, 'animals', '🦅', 'الصقر يطير عاليًا.', 'Der Falke fliegt hoch.'],
  [15, 'animals', '🐸', 'الضفدع يقفز.', 'Der Frosch springt.'],
  [16, 'animals', '🐦', 'الطائر يغني.', 'Der Vogel singt.'],
  [17, 'school', '✉️', 'أضع الرسالة في الظرف.', 'Ich lege den Brief in den Umschlag.'],
  [18, 'body', '👁️', 'أرى بعيني.', 'Ich sehe mit meinem Auge.'],
  [19, 'animals', '🐦‍⬛', 'الغراب أسود.', 'Der Rabe ist schwarz.'],
  [20, 'animals', '🐘', 'الفيل كبير جدًا.', 'Der Elefant ist sehr groß.'],
  [21, 'nature', '🌙', 'القمر يظهر في الليل.', 'Der Mond erscheint in der Nacht.'],
  [22, 'school', '📖', 'أقرأ الكتاب كل يوم.', 'Ich lese jeden Tag das Buch.'],
  [23, 'food', '🍋', 'الليمون حامض.', 'Die Zitrone ist sauer.'],
  [24, 'food', '🍌', 'الموز أصفر.', 'Die Banane ist gelb.'],
  [25, 'nature', '⭐', 'النجم يلمع في السماء.', 'Der Stern leuchtet am Himmel.'],
  [26, 'nature', '🌙', 'الهلال في السماء.', 'Die Mondsichel ist am Himmel.'],
  [27, 'nature', '🌹', 'الوردة حمراء.', 'Die Rose ist rot.'],
  [28, 'body', '✋', 'أكتب بيدي.', 'Ich schreibe mit meiner Hand.'],
];
const schoolExtra: Omit<Word, 'audio'>[] = [
  { id: 'qalam', ar: 'قلم', de: 'Stift', category: 'school', emoji: '✏️', sentenceAr: 'أكتب بالقلم.', sentenceDe: 'Ich schreibe mit dem Stift.' },
  { id: 'daftar', ar: 'دفتر', de: 'Heft', category: 'school', emoji: '📓', sentenceAr: 'الدفتر في حقيبتي.', sentenceDe: 'Das Heft ist in meiner Tasche.' },
  { id: 'bab', ar: 'باب', de: 'Tür', category: 'school', emoji: '🚪', sentenceAr: 'أفتح الباب.', sentenceDe: 'Ich öffne die Tür.' },
  { id: 'kursi', ar: 'كرسي', de: 'Stuhl', category: 'school', emoji: '🪑', sentenceAr: 'أجلس على الكرسي.', sentenceDe: 'Ich sitze auf dem Stuhl.' },
  { id: 'haqiba', ar: 'حقيبة', de: 'Tasche', category: 'school', emoji: '🎒', sentenceAr: 'الحقيبة جديدة.', sentenceDe: 'Die Tasche ist neu.' },
];
export const words: Word[] = [
  ...meta.map(([letterId, category, emoji, sentenceAr, sentenceDe]) => {
    const letter = letters[letterId - 1]!;
    return { id: `w${letterId}`, ar: letter.exampleAr, de: letter.exampleDe, category, emoji, sentenceAr, sentenceDe, audio: letter.exampleAudio };
  }),
  ...schoolExtra,
];
export const audioWords = words.filter((w) => w.audio);
/** Profile pools: Discover short familiar words, Build medium, Explore all incl. longer. */
export function wordPool(level: LevelId): Word[] {
  if (level === 'discover') return words.filter((w) => [...w.ar].length <= 3);
  if (level === 'build') return words.filter((w) => [...w.ar].length <= 4);
  return words;
}
/** Deterministic distractors: same category first, then spaced others. */
export function wordChoices(target: Word, count: number, pool: Word[] = words): Word[] {
  const picked: Word[] = [];
  for (const c of pool.filter((w) => w.id !== target.id && w.emoji !== target.emoji && w.category === target.category)) {
    if (picked.length < count - 1 && !picked.some((x) => x.emoji === c.emoji)) picked.push(c);
  }
  const others = pool.filter((w) => w.id !== target.id && w.emoji !== target.emoji && !picked.includes(w));
  for (let i = 0; picked.length < count - 1 && others.length; i++) {
    const c = others[(target.ar.length * 7 + i * 5 + target.id.length) % others.length]!;
    if (!picked.includes(c) && !picked.some((x) => x.emoji === c.emoji)) picked.push(c);
  }
  return [...picked, target].sort((a, b) => a.id.localeCompare(b.id));
}
export function missingLetter(word: Word): { shown: string; missing: string; index: number } {
  const chars = [...word.ar];
  const index = Math.min(1, chars.length - 1);
  return { shown: chars.map((c, i) => (i === index ? 'ـ' : c)).join(''), missing: chars[index]!, index };
}
