import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { gameFolders } from '../data/gameFolders';

// مدينة الألعاب index: one folder card per game, in the old site's order
// (crocodile first). Each card opens that game's own route
// /worlds/games-city/<slug> — no stacked sections, no anchor links.
const cards = gameFolders;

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
        {cards.map((card) => <div key={card.slug} className="word-card game-card">
          <span className="game-card__glyph" aria-hidden="true">📁 {card.emoji}</span>
          <small lang="ar" dir="rtl">{card.kickerAr}</small>
          <strong lang="ar" dir="rtl">{card.titleAr}</strong>
          <span lang="de" dir="ltr">{card.titleDe}</span>
          <small>{ar ? card.descAr : card.descDe}</small>
          <Link className="button button--primary" to={`/worlds/games-city/${card.slug}`}
            aria-label={`${ar ? 'العب الآن' : 'Jetzt spielen'}: ${card.titleAr}`}>
            {ar ? 'العب الآن ←' : 'Jetzt spielen →'}</Link>
        </div>)}
      </div>
    </section>
    <p><Link className="button button--secondary" to="/worlds/games">
      {ar ? 'ألعاب عالم الألعاب الست: ابحث، ذاكرة، مغامرة · Sechs Spiele' : 'Sechs Spiele der Spielewelt · ألعاب عالم الألعاب'}</Link></p>
  </article>;
}
