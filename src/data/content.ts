export type Locale = 'ar' | 'de';
export type LevelId = 'discover' | 'build' | 'explore';

export interface LocalizedText { ar: string; de: string }
export interface Level {
  id: LevelId;
  age: LocalizedText;
  name: LocalizedText;
  promise: LocalizedText;
  focus: LocalizedText[];
}
export interface World {
  id: string;
  glyph: string;
  accent: 'teal' | 'coral' | 'marigold' | 'sky' | 'berry' | 'sage';
  title: LocalizedText;
  description: LocalizedText;
  objective: LocalizedText;
  levels: LevelId[];
  phase: number;
  activities: LocalizedText[];
}

export const levels: Level[] = [
  {
    id: 'discover',
    age: { ar: '6–7 سنوات', de: '6–7 Jahre' },
    name: { ar: 'اكتشف', de: 'Entdecken' },
    promise: { ar: 'حروف كبيرة، صوت واضح، وخطوات صغيرة ممتعة.', de: 'Große Buchstaben, klare Laute und kleine, fröhliche Schritte.' },
    focus: [
      { ar: 'التعرّف إلى الحروف', de: 'Buchstaben erkennen' },
      { ar: 'النطق والحركات', de: 'Laute und Harakat' },
      { ar: 'التتبّع واللعب', de: 'Nachspuren und Spielen' },
    ],
  },
  {
    id: 'build',
    age: { ar: '8–9 سنوات', de: '8–9 Jahre' },
    name: { ar: 'ابنِ', de: 'Aufbauen' },
    promise: { ar: 'نصل الحروف، نبني الكلمات، ونقرأ بثقة أكبر.', de: 'Buchstaben verbinden, Wörter bauen und sicherer lesen.' },
    focus: [
      { ar: 'تكوين الكلمات', de: 'Wörter bilden' },
      { ar: 'القراءة والاستماع', de: 'Lesen und Hören' },
      { ar: 'تحديات متدرجة', de: 'Wachsende Herausforderungen' },
    ],
  },
  {
    id: 'explore',
    age: { ar: '10 سنوات', de: '10 Jahre' },
    name: { ar: 'استكشف', de: 'Erforschen' },
    promise: { ar: 'قصص أطول، فهم أعمق، واختيارات مستقلة.', de: 'Längere Geschichten, tieferes Verstehen und eigene Wege.' },
    focus: [
      { ar: 'فهم المقروء', de: 'Leseverstehen' },
      { ar: 'قصص ومفردات', de: 'Geschichten und Wortschatz' },
      { ar: 'تعلّم مستقل', de: 'Selbstständig lernen' },
    ],
  },
];

export const worlds: World[] = [
  {
    id: 'letters', glyph: 'ب', accent: 'teal', phase: 2, levels: ['discover', 'build', 'explore'],
    title: { ar: 'عالم الحروف', de: 'Buchstabenwelt' },
    description: { ar: '28 حرفًا، أشكالها، وأصواتها.', de: '28 Buchstaben, ihre Formen und Laute.' },
    objective: { ar: 'التعرّف إلى كل حرف وتمييز أشكاله الأربعة والحروف الستة غير المتصلة.', de: 'Jeden Buchstaben erkennen, seine vier Formen und die sechs nicht verbindenden Buchstaben unterscheiden.' },
    activities: [{ ar: 'بطاقات الحروف', de: 'Buchstabenkarten' }, { ar: 'أشكال الحرف', de: 'Buchstabenformen' }, { ar: 'اسمع واختر', de: 'Hören und wählen' }],
  },
  {
    id: 'sounds', glyph: 'َ', accent: 'marigold', phase: 2, levels: ['discover', 'build', 'explore'],
    title: { ar: 'الأصوات والحركات', de: 'Laute & Harakat' },
    description: { ar: 'فتحة وضمة وكسرة تصنع موسيقى الكلمة.', de: 'Fatha, Damma und Kasra machen die Musik der Wörter.' },
    objective: { ar: 'ربط علامات التشكيل بالصوت الصحيح داخل مقاطع وكلمات قصيرة.', de: 'Vokalzeichen mit dem richtigen Laut in Silben und kurzen Wörtern verbinden.' },
    activities: [{ ar: 'اسمع واختر الحرف', de: 'Hören und Buchstaben wählen' }, { ar: 'قارن الأصوات المتشابهة', de: 'Ähnliche Laute vergleichen' }, { ar: 'مختبر الحركات', de: 'Harakat-Labor' }, { ar: 'تحدي الاستماع', de: 'Hör-Challenge' }],
  },
  {
    id: 'words', glyph: 'ك', accent: 'coral', phase: 2, levels: ['discover', 'build', 'explore'],
    title: { ar: 'عالم الكلمات', de: 'Wörterwelt' },
    description: { ar: '33 كلمة بصوت ومعنى وصورة، نبنيها ونقرأها.', de: '33 Wörter mit Klang, Bedeutung und Bild – bauen und lesen.' },
    objective: { ar: 'بناء كلمات من الحروف المتعلمة وفهم معناها بالعربية والألمانية.', de: 'Wörter aus gelernten Buchstaben bauen und ihre Bedeutung auf Arabisch und Deutsch verstehen.' },
    activities: [{ ar: 'مفردات مصورة', de: 'Bildwortschatz' }, { ar: 'طابق الصورة والمعنى', de: 'Bild und Bedeutung zuordnen' }, { ar: 'ابنِ الكلمة', de: 'Wort bauen' }, { ar: 'الكلمة في جملة', de: 'Wort im Satz' }],
  },
  {
    id: 'writing', glyph: '✎', accent: 'sky', phase: 2, levels: ['discover', 'build', 'explore'],
    title: { ar: 'عالم الكتابة', de: 'Schreibwelt' },
    description: { ar: 'نتتبّع الحروف ونكتب الكلمات من اليمين.', de: 'Buchstaben nachspuren und Wörter von rechts schreiben.' },
    objective: { ar: 'تعلّم اتجاه كتابة الحروف وترتيب خطواتها بأدوات لمس ولوحة مفاتيح بديلة.', de: 'Schreibrichtung und Strichfolge mit Touch und einer Tastatur-Alternative lernen.' },
    activities: [{ ar: 'تتبّع الحرف واكتبه', de: 'Buchstaben nachspuren' }, { ar: 'أشكال الحرف', de: 'Buchstabenformen' }, { ar: 'انسخ الكلمة', de: 'Wort abschreiben' }],
  },
  {
    id: 'games', glyph: '★', accent: 'berry', phase: 2, levels: ['discover', 'build', 'explore'],
    title: { ar: 'مدينة الألعاب', de: 'Spielestadt' },
    description: { ar: 'التمساح والبطة والثعلب يصطادون الحروف، وأبطال الحروف وبحث الكلمات والمزيد.', de: 'Krokodil, Ente und Fuchs fangen Buchstaben, dazu Helden, Wörtersuche und mehr.' },
    objective: { ar: 'تثبيت الحروف والكلمات بتغذية راجعة فورية وتلميحات تساعد على المحاولة من جديد.', de: 'Buchstaben und Wörter mit sofortigem Feedback und hilfreichen Tipps festigen.' },
    activities: [{ ar: 'التمساح وصيد الحروف', de: 'Krokodil fängt Buchstaben' }, { ar: 'أبطال الحروف', de: 'Buchstaben-Helden' }, { ar: 'ابحث عن الكلمات', de: 'Wörtersuche' }, { ar: 'عجلة الأسماء', de: 'Namensrad' }],
  },
  {
    id: 'stories', glyph: 'ق', accent: 'sage', phase: 3, levels: ['discover', 'build', 'explore'],
    title: { ar: 'جزيرة القصص', de: 'Geschichteninsel' },
    description: { ar: '28 قصة صوتية تنمو مع القارئ.', de: '28 Hörgeschichten, die mit den Lesenden wachsen.' },
    objective: { ar: 'الاستماع والقراءة والفهم مع نص مرافق وأسئلة لطيفة بعد كل قصة.', de: 'Hören, lesen und verstehen – mit Text und freundlichen Fragen nach jeder Geschichte.' },
    activities: [{ ar: 'استمع واقرأ', de: 'Hören und lesen' }, { ar: 'كلمات القصة', de: 'Wörter der Geschichte' }, { ar: 'ماذا فهمت؟', de: 'Was hast du verstanden?' }],
  },
  {
    id: 'listening', glyph: '♪', accent: 'marigold', phase: 3, levels: ['discover', 'build', 'explore'],
    title: { ar: 'محطة الاستماع', de: 'Hörstation' },
    description: { ar: 'عربية وألمانية، جملة بعد جملة.', de: 'Arabisch und Deutsch, Satz für Satz.' },
    objective: { ar: 'فهم جمل قصيرة وربط الصوت بالمعنى والنص.', de: 'Kurze Sätze verstehen und Klang, Bedeutung und Text verbinden.' },
    activities: [{ ar: 'فريق الإملاء', de: 'Diktat-Team' }, { ar: 'عطلة نهاية الأسبوع', de: 'Wochenende' }, { ar: 'من أنا؟', de: 'Wer bin ich?' }],
  },
];

export const progression: LocalizedText[] = [
  { ar: 'الحروف', de: 'Buchstaben' }, { ar: 'النطق', de: 'Aussprache' },
  { ar: 'الأشكال', de: 'Formen' }, { ar: 'الحركات', de: 'Harakat' },
  { ar: 'المفردات', de: 'Wortschatz' }, { ar: 'الكلمات', de: 'Wörter' },
  { ar: 'القراءة', de: 'Lesen' }, { ar: 'الكتابة', de: 'Schreiben' },
  { ar: 'الاستماع', de: 'Hören' }, { ar: 'القصص', de: 'Geschichten' },
  { ar: 'الفهم', de: 'Verstehen' },
];

export function getWorld(id: string | undefined): World | undefined {
  return worlds.find((world) => world.id === id);
}
