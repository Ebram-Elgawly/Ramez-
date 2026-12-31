import { letters, type Letter } from './letters';

// The recovered recordings pronounce example words (verified by transcription),
// not isolated letter sounds. Sounds activities therefore always ask about the
// sound a heard word begins with, and labels say so.
export const similarPairs: [number, number][] = [
  [12, 14], // س / ص
  [3, 16], // ت / ط
  [8, 15], // د / ض
  [6, 26], // ح / ه
  [18, 19], // ع / غ
  [21, 22], // ق / ك
  [4, 9], // ث / ذ
  [17, 9], // ظ / ذ
  [7, 19], // خ / غ
];

export function letterById(id: number): Letter {
  return letters.find((l) => l.id === id) ?? letters[0]!;
}

export function similarTo(id: number): Letter[] {
  const ids = similarPairs.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));
  return ids.map(letterById);
}

/** Deterministic choices: similar-sound distractors first, then spaced letters. */
export function soundChoices(target: Letter, count: number): Letter[] {
  const picked: Letter[] = [];
  for (const c of similarTo(target.id)) {
    if (picked.length < count - 1) picked.push(c);
  }
  const others = letters.filter((l) => l.id !== target.id && !picked.includes(l));
  for (let i = 0; picked.length < count - 1; i++) {
    const candidate = others[(target.id * 7 + i * 5) % others.length]!;
    if (!picked.includes(candidate)) picked.push(candidate);
  }
  return [...picked, target].sort((a, b) => ((a.id * 13) % 29) - ((b.id * 13) % 29));
}

export interface Haraka {
  id: string;
  mark: string;
  syllable: string;
  nameAr: string;
  nameDe: string;
  explainAr: string;
  explainDe: string;
}

// Visual harakat lab. No original isolated haraka recordings are verified in
// the recovered archive, so these cards deliberately carry no audio button.
export const harakat: Haraka[] = [
  { id: 'fatha', mark: 'َ', syllable: 'بَ', nameAr: 'فتحة', nameDe: 'Fatha', explainAr: 'صوت قصير مثل «a»: بَ', explainDe: 'Kurzes „a“: بَ (ba)' },
  { id: 'kasra', mark: 'ِ', syllable: 'بِ', nameAr: 'كسرة', nameDe: 'Kasra', explainAr: 'صوت قصير مثل «i»: بِ', explainDe: 'Kurzes „i“: بِ (bi)' },
  { id: 'damma', mark: 'ُ', syllable: 'بُ', nameAr: 'ضمة', nameDe: 'Damma', explainAr: 'صوت قصير مثل «u»: بُ', explainDe: 'Kurzes „u“: بُ (bu)' },
  { id: 'sukoon', mark: 'ْ', syllable: 'بْ', nameAr: 'سكون', nameDe: 'Sukoon', explainAr: 'لا صوت متحرك بعد الحرف: بْ', explainDe: 'Kein Vokal nach dem Buchstaben: بْ' },
  { id: 'shadda', mark: 'ّ', syllable: 'بّ', nameAr: 'شدة', nameDe: 'Schadda', explainAr: 'الحرف يُنطق مضاعفًا: بّ', explainDe: 'Der Buchstabe wird verdoppelt gesprochen: بّ' },
  { id: 'tanween', mark: 'ً', syllable: 'بًا', nameAr: 'تنوين', nameDe: 'Tanwin', explainAr: 'نهاية بصوت «n»: بًا، بٍِ، بٌ', explainDe: 'Endung mit „n“-Laut: بًا، بٍِ، بٌ' },
];

export const challengeRounds = [2, 12, 18, 21, 6].map(letterById);
