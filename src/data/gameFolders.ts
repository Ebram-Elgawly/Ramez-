// مدينة الألعاب folders: every game has its own route under
// /worlds/games-city/<slug>, mirroring the old site's internal order:
// crocodile first, then duck, fox, animal garden, heroes, then the rest.
export interface GameFolder {
  slug: string;
  emoji: string;
  kickerAr: string; kickerDe: string;
  titleAr: string; titleDe: string;
  descAr: string; descDe: string;
  /** LegacyActivitiesPage section id, or ListeningPage section id. */
  section: string;
  listening?: boolean;
  animalLetter?: string;
  lockAnimal?: boolean;
}

export const gameFolders: GameFolder[] = [
  { slug: 'crocodile', emoji: '🐊', section: 'animal-catch', animalLetter: 'ت', lockAnimal: true,
    kickerAr: 'مغامرة التمساح · حرف التاء', kickerDe: 'Krokodil-Abenteuer · Tā',
    titleAr: 'التمساح وصيد الحروف', titleDe: 'Das Krokodil fängt Buchstaben',
    descAr: 'ساعد التمساح في اصطياد ١٠ طيور تحمل أشكال حرف التاء المختلفة!',
    descDe: 'Hilf dem Krokodil, 10 Vögel mit Formen des Tā zu fangen!' },
  { slug: 'duck', emoji: '🦆', section: 'animal-catch', animalLetter: 'ب', lockAnimal: true,
    kickerAr: 'حديقة الحيوانات والحروف · حرف الباء', kickerDe: 'Tiere und Buchstaben · Bā',
    titleAr: 'البطة وصيد حرف الباء', titleDe: 'Die Ente fängt das Bā',
    descAr: 'ساعد البطة في اصطياد ١٠ طيور تحمل أشكال حرف الباء المختلفة!',
    descDe: 'Hilf der Ente, 10 Vögel mit Formen des Bā zu fangen!' },
  { slug: 'fox', emoji: '🦊', section: 'animal-catch', animalLetter: 'ث', lockAnimal: true,
    kickerAr: 'حديقة الحيوانات والحروف · حرف الثاء', kickerDe: 'Tiere und Buchstaben · Thā',
    titleAr: 'الثعلب وصيد حرف الثاء', titleDe: 'Der Fuchs fängt das Thā',
    descAr: 'ساعد الثعلب في اصطياد ١٠ طيور تحمل أشكال حرف الثاء المختلفة!',
    descDe: 'Hilf dem Fuchs, 10 Vögel mit Formen des Thā zu fangen!' },
  { slug: 'animal-garden', emoji: '🦁', section: 'animal-catch',
    kickerAr: 'حديقة الحيوانات والحروف · ٢٨ حرفًا', kickerDe: 'Tiere und Buchstaben · 28 Buchstaben',
    titleAr: 'حديقة الحيوانات والحروف', titleDe: 'Tiergarten der Buchstaben',
    descAr: 'لكل حرف حيوانه: اختر الحيوان واصطد ١٠ طيور تحمل أشكال حرفه!',
    descDe: 'Jeder Buchstabe hat sein Tier: Wähle ein Tier und fange 10 Vögel mit seinen Formen!' },
  { slug: 'heroes', emoji: '⚽', section: 'heroes',
    kickerAr: 'تحدّي التسديد', kickerDe: 'Schuss-Challenge',
    titleAr: 'أبطال الحروف', titleDe: 'Buchstaben-Helden',
    descAr: 'سدّد الكرات نحو المرمى الذي يحمل شكل الحرف الذي تختاره!',
    descDe: 'Schieße den Ball in das Tor mit der gesuchten Buchstabenform!' },
  { slug: 'word-search', emoji: '🔎', section: 'word-search',
    kickerAr: 'ابحث عن الكلمات', kickerDe: 'Wörtersuche',
    titleAr: 'ابحث عن الكلمات', titleDe: 'Wörtersuche',
    descAr: 'اعثر على الكلمات في الشبكة، ثم اكتبها بالقلم أو بإصبعك.',
    descDe: 'Finde die Wörter im Buchstabenfeld und schreibe sie darunter.' },
  { slug: 'dictation', emoji: '✍️', section: 'dictation', listening: true,
    kickerAr: 'لعب جماعي', kickerDe: 'Gemeinsam schreiben',
    titleAr: 'فريق الإملاء', titleDe: 'Diktat-Team',
    descAr: 'ثلاثة أطفال في كل فريق؛ كل طفل يكتب كلمة واحدة!',
    descDe: 'Drei Kinder bilden ein Team. Jedes Kind schreibt ein Wort!' },
  { slug: 'picture-letter', emoji: '🎯', section: 'picture-letter',
    kickerAr: 'لعبة الصورة والحرف', kickerDe: 'Bild-Buchstaben-Spiel',
    titleAr: 'لعبة الصورة والحرف', titleDe: 'Bild-Buchstaben-Spiel',
    descAr: 'شاهد الصورة، واختر الحرف المناسب، واجمع النجوم!',
    descDe: 'Schau dir das Bild an, finde den passenden Buchstaben und sammle Sterne!' },
  { slug: 'weekend', emoji: '🌈', section: 'weekend', listening: true,
    kickerAr: 'عطلة نهاية الأسبوع', kickerDe: 'Wochenende',
    titleAr: 'ماذا فعلت في عطلة نهاية الأسبوع؟', titleDe: 'Was hast du am Wochenende gemacht?',
    descAr: 'اختر الجمل التي تصف عطلتك، واستمع إليها بالعربية والألمانية.',
    descDe: 'Wähle die Sätze, die dein Wochenende beschreiben, und höre sie auf Arabisch und Deutsch.' },
  { slug: 'who-am-i', emoji: '🌟', section: 'intro', listening: true,
    kickerAr: 'من أنا؟', kickerDe: 'Wer bin ich?',
    titleAr: 'من أنا؟ وماذا أحب؟', titleDe: 'Wer bin ich und was mag ich?',
    descAr: 'تعرّف على نفسك واستمع إلى نصك الشخصي بالعربية والألمانية.',
    descDe: 'Stelle dich vor und höre deinen persönlichen Text auf Arabisch und Deutsch.' },
  { slug: 'guesser', emoji: '🎈', section: 'guesser',
    kickerAr: 'لعبة التخمين', kickerDe: 'Wort-Rätsel',
    titleAr: 'المُشَنِّقَة؟ لا! مُخَمِّنُ الكلمات', titleDe: 'Wörter erraten',
    descAr: 'خمّن حروف الكلمة، واكتشفها، ثم اكتبها بإصبعك!',
    descDe: 'Errate die Buchstaben, entdecke das Wort und schreibe es mit dem Finger.' },
  { slug: 'flags', emoji: '🌍', section: 'flags',
    kickerAr: 'أعلام العالم العربي', kickerDe: 'Flaggen der arabischen Welt',
    titleAr: 'خمّن العلم وكوّن اسم الدولة', titleDe: 'Land erraten, Namen bilden',
    descAr: 'تعرّف على الدولة من عاصمتها، رتّب الحروف، ثم اكتب اسم البلد بإصبعك.',
    descDe: 'Erkenne das Land an der Hauptstadt, ordne die Buchstaben und schreibe den Namen.' },
  { slug: 'name-wheel', emoji: '🎡', section: 'name-wheel',
    kickerAr: 'من عليه الدور؟', kickerDe: 'Wer ist dran?',
    titleAr: 'عجلة الأسماء', titleDe: 'Namensrad',
    descAr: 'اكتب أسماء طلاب الفصل، لف العجلة، ودعها تختار صاحب الدور!',
    descDe: 'Schreibe die Namen der Klasse auf und lass das Glücksrad entscheiden!' },
  { slug: 'words-from-letters', emoji: '✨', section: 'words-from-letters',
    kickerAr: 'من حروفي أصنع كلمات', kickerDe: 'Wörter aus meinen Buchstaben',
    titleAr: 'من حروفي أصنع كلمات', titleDe: 'Wörter aus meinen Buchstaben',
    descAr: 'اختر الحروف التي تعلّمها الأطفال، وسنقترح كلمات لا تستخدم إلا هذه الحروف.',
    descDe: 'Wähle die gelernten Buchstaben. Wir zeigen passende Wörter.' },
  { slug: 'build-word', emoji: '🧩', section: 'build-word',
    kickerAr: 'كوّن كلمة', kickerDe: 'Wörter bilden',
    titleAr: 'كوّن كلمة من الحروف', titleDe: 'Wort aus Buchstaben bilden',
    descAr: 'شاهد الحروف منفصلة، ثم اكتبها متصلة لتكوّن الكلمة.',
    descDe: 'Verbinde die Buchstaben mit Finger oder Maus.' },
];
