import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';

// مدينة الألعاب: the old «حروفي» games section as visible cards with the
// original names and a direct «العب الآن» link into each game. Arabic first,
// German support. Emoji only — archive animal/flag imagery stays out until
// its licence is documented.
interface GameCard {
  emoji: string;
  kickerAr: string; kickerDe: string;
  titleAr: string; titleDe: string;
  descAr: string; descDe: string;
  to: string;
}
const cards: GameCard[] = [
  { emoji: '🐊', kickerAr: 'مغامرة التمساح · حرف التاء', kickerDe: 'Krokodil-Abenteuer · Tā',
    titleAr: 'التمساح وصيد الحروف', titleDe: 'Das Krokodil fängt Buchstaben',
    descAr: 'ساعد التمساح في اصطياد ١٠ طيور تحمل أشكال حرف التاء المختلفة!',
    descDe: 'Hilf dem Krokodil, 10 Vögel mit Formen des Tā zu fangen!',
    to: '/worlds/legacy-activities?letter=ت#animal-catch' },
  { emoji: '🦆', kickerAr: 'حديقة الحيوانات والحروف · حرف الباء', kickerDe: 'Tiere und Buchstaben · Bā',
    titleAr: 'البطة وصيد حرف الباء', titleDe: 'Die Ente fängt das Bā',
    descAr: 'ساعد البطة في اصطياد ١٠ طيور تحمل أشكال حرف الباء المختلفة!',
    descDe: 'Hilf der Ente, 10 Vögel mit Formen des Bā zu fangen!',
    to: '/worlds/legacy-activities?letter=ب#animal-catch' },
  { emoji: '🦊', kickerAr: 'حديقة الحيوانات والحروف · حرف الثاء', kickerDe: 'Tiere und Buchstaben · Thā',
    titleAr: 'الثعلب وصيد حرف الثاء', titleDe: 'Der Fuchs fängt das Thā',
    descAr: 'ساعد الثعلب في اصطياد ١٠ طيور تحمل أشكال حرف الثاء المختلفة!',
    descDe: 'Hilf dem Fuchs, 10 Vögel mit Formen des Thā zu fangen!',
    to: '/worlds/legacy-activities?letter=ث#animal-catch' },
  { emoji: '⚽', kickerAr: 'تحدّي التسديد', kickerDe: 'Schuss-Challenge',
    titleAr: 'أبطال الحروف', titleDe: 'Buchstaben-Helden',
    descAr: 'سدّد الكرات نحو المرمى الذي يحمل شكل الحرف الذي تختاره!',
    descDe: 'Schieße den Ball in das Tor mit der gesuchten Buchstabenform!',
    to: '/worlds/legacy-activities#heroes' },
  { emoji: '🔎', kickerAr: 'ابحث عن الكلمات', kickerDe: 'Wörtersuche',
    titleAr: 'ابحث عن الكلمات', titleDe: 'Wörtersuche',
    descAr: 'اعثر على الكلمات في الشبكة، ثم اكتبها بالقلم أو بإصبعك.',
    descDe: 'Finde die Wörter im Buchstabenfeld und schreibe sie darunter.',
    to: '/worlds/legacy-activities#word-search' },
  { emoji: '🎯', kickerAr: 'لعبة الصورة والحرف', kickerDe: 'Bild-Buchstaben-Spiel',
    titleAr: 'لعبة الصورة والحرف', titleDe: 'Bild-Buchstaben-Spiel',
    descAr: 'شاهد الصورة، واختر الحرف المناسب، واجمع النجوم!',
    descDe: 'Schau dir das Bild an, finde den passenden Buchstaben und sammle Sterne!',
    to: '/worlds/legacy-activities#picture-letter' },
  { emoji: '🎈', kickerAr: 'لعبة التخمين', kickerDe: 'Wort-Rätsel',
    titleAr: 'المُشَنِّقَة؟ لا! مُخَمِّنُ الكلمات', titleDe: 'Wörter erraten',
    descAr: 'خمّن حروف الكلمة، واكتشفها، ثم اكتبها بإصبعك!',
    descDe: 'Errate die Buchstaben, entdecke das Wort und schreibe es mit dem Finger.',
    to: '/worlds/legacy-activities#guesser' },
  { emoji: '🌍', kickerAr: 'أعلام العالم العربي', kickerDe: 'Flaggen der arabischen Welt',
    titleAr: 'خمّن العلم وكوّن اسم الدولة', titleDe: 'Land erraten, Namen bilden',
    descAr: 'تعرّف على الدولة من عاصمتها، رتّب الحروف، ثم اكتب اسم البلد بإصبعك.',
    descDe: 'Erkenne das Land an der Hauptstadt, ordne die Buchstaben und schreibe den Namen.',
    to: '/worlds/legacy-activities#flags' },
  { emoji: '🎡', kickerAr: 'من عليه الدور؟', kickerDe: 'Wer ist dran?',
    titleAr: 'عجلة الأسماء', titleDe: 'Namensrad',
    descAr: 'اكتب أسماء طلاب الفصل، لف العجلة، ودعها تختار صاحب الدور!',
    descDe: 'Schreibe die Namen der Klasse auf und lass das Glücksrad entscheiden!',
    to: '/worlds/legacy-activities#name-wheel' },
  { emoji: '✨', kickerAr: 'من حروفي أصنع كلمات', kickerDe: 'Wörter aus meinen Buchstaben',
    titleAr: 'من حروفي أصنع كلمات', titleDe: 'Wörter aus meinen Buchstaben',
    descAr: 'اختر الحروف التي تعلّمها الأطفال، وسنقترح كلمات لا تستخدم إلا هذه الحروف.',
    descDe: 'Wähle die gelernten Buchstaben. Wir zeigen passende Wörter.',
    to: '/worlds/legacy-activities#words-from-letters' },
  { emoji: '🧩', kickerAr: 'كوّن كلمة', kickerDe: 'Wörter bilden',
    titleAr: 'كوّن كلمة من الحروف', titleDe: 'Wort aus Buchstaben bilden',
    descAr: 'شاهد الحروف منفصلة، ثم اكتبها متصلة لتكوّن الكلمة.',
    descDe: 'Verbinde die Buchstaben mit Finger oder Maus.',
    to: '/worlds/legacy-activities#build-word' },
  { emoji: '✍️', kickerAr: 'لعب جماعي', kickerDe: 'Gemeinsam schreiben',
    titleAr: 'فريق الإملاء', titleDe: 'Diktat-Team',
    descAr: 'ثلاثة أطفال في كل فريق؛ كل طفل يكتب كلمة واحدة!',
    descDe: 'Drei Kinder bilden ein Team. Jedes Kind schreibt ein Wort!',
    to: '/worlds/listening#dictation-title' },
  { emoji: '🌈', kickerAr: 'عطلة نهاية الأسبوع', kickerDe: 'Wochenende',
    titleAr: 'ماذا فعلت في عطلة نهاية الأسبوع؟', titleDe: 'Was hast du am Wochenende gemacht?',
    descAr: 'اختر الجمل التي تصف عطلتك، واستمع إليها بالعربية والألمانية.',
    descDe: 'Wähle die Sätze, die dein Wochenende beschreiben, und höre sie auf Arabisch und Deutsch.',
    to: '/worlds/listening#weekend-title' },
  { emoji: '🌟', kickerAr: 'من أنا؟', kickerDe: 'Wer bin ich?',
    titleAr: 'من أنا؟ وماذا أحب؟', titleDe: 'Wer bin ich und was mag ich?',
    descAr: 'تعرّف على نفسك واستمع إلى نصك الشخصي بالعربية والألمانية.',
    descDe: 'Stelle dich vor und höre deinen persönlichen Text auf Arabisch und Deutsch.',
    to: '/worlds/listening#intro-title' },
];

export function GamesCityPage() {
  const { locale } = useApp();
  const ar = locale === 'ar';
  return <article className="letters-page">
    <Link className="back-link" to="/worlds/games">{ar ? '→ عالم الألعاب' : '← Spielewelt'}</Link>
    <header className="letters-hero">
      <div>
        <p className="eyebrow">{ar ? 'أَلْعَابٌ وَاكْتِشَاف · SPIELEN' : 'SPIELEN · أَلْعَابٌ وَاكْتِشَاف'}</p>
        <h1>{ar ? 'مدينة الألعاب · هَيَّا نَلْعَب! 🎈' : 'Spielestadt · هَيَّا نَلْعَب! 🎈'}</h1>
        <p>{ar
          ? 'كل ألعاب حروفي هنا بأسمائها: صيد الحروف مع التمساح والبطة والثعلب، أبطال الحروف، بحث الكلمات، والمزيد. اضغط «العب الآن» وابدأ مباشرة.'
          : 'Alle حروفي-Spiele mit ihren Namen: Buchstaben fangen mit Krokodil, Ente und Fuchs, Buchstaben-Helden, Wörtersuche und mehr. Tippe auf „Jetzt spielen“ und leg los.'}</p>
        <p lang={ar ? 'de' : 'ar'} dir={ar ? 'ltr' : 'rtl'} className="hint">{ar
          ? 'Schau dir das Bild an, finde den passenden Buchstaben und sammle Sterne!'
          : 'شاهد الصورة، واختر الحرف المناسب، واجمع النجوم!'}</p>
      </div>
      <div className="progress-card" aria-live="polite">
        <strong>{cards.length}</strong>
        <span>{ar ? 'لعبة ونشاطًا' : 'Spiele und Aktivitäten'}</span>
        <small>{ar ? 'بلا حساب طفل وبلا تتبع' : 'Kein Kinderkonto, kein Tracking'}</small>
      </div>
    </header>
    <section aria-label={ar ? 'بطاقات مدينة الألعاب' : 'Karten der Spielestadt'}>
      <div className="word-grid">
        {cards.map((card) => <div key={card.titleAr} className="word-card game-card">
          <span className="game-card__glyph" aria-hidden="true">{card.emoji}</span>
          <small lang="ar" dir="rtl">{card.kickerAr}</small>
          <strong lang="ar" dir="rtl">{card.titleAr}</strong>
          <span lang="de" dir="ltr">{card.titleDe}</span>
          <small>{ar ? card.descAr : card.descDe}</small>
          <Link className="button button--primary" to={card.to}
            aria-label={`${ar ? 'العب الآن' : 'Jetzt spielen'}: ${card.titleAr}`}>
            {ar ? 'العب الآن ←' : 'Jetzt spielen →'}</Link>
        </div>)}
      </div>
    </section>
    <p><Link className="button button--secondary" to="/worlds/games">
      {ar ? 'ألعاب عالم الألعاب الست: ابحث، ذاكرة، مغامرة · Sechs Spiele' : 'Sechs Spiele der Spielewelt · ألعاب عالم الألعاب'}</Link></p>
  </article>;
}
