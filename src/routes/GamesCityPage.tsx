import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { gameFolders } from '../data/gameFolders';

// مدينة الألعاب index: one folder card per game, in the old site's order
// (crocodile first and featured). Each card opens that game's own route
// /worlds/games-city/<slug> — no stacked sections, no anchor links.
export function GamesCityPage() {
  const { locale } = useApp();
  const ar = locale === 'ar';
  const [featured, ...rest] = gameFolders;
  return <article className="letters-page">
    <Link className="back-link" to="/worlds/games">{ar ? '→ عالم الألعاب' : '← Spielewelt'}</Link>
    <header className="city-hero">
      <p className="eyebrow">{ar ? 'أَلْعَابٌ وَاكْتِشَاف · SPIELEN' : 'SPIELEN · أَلْعَابٌ وَاكْتِشَاف'}</p>
      <h1>{ar ? 'مدينة الألعاب · هَيَّا نَلْعَب! 🎈' : 'Spielestadt · هَيَّا نَلْعَب! 🎈'}</h1>
      <p>{ar
        ? 'اختر لعبة وابدأ مباشرة. كل لعبة لها مكانها الخاص، واجمع النجوم ⭐'
        : 'Wähle ein Spiel und leg direkt los. Jedes Spiel hat seinen eigenen Platz – sammle Sterne ⭐'}</p>
    </header>
    {featured && (
      <div className="rise-in">
        <Link className="game-feature" to={`/worlds/games-city/${featured.slug}`}
          aria-label={`${ar ? 'العب الآن' : 'Jetzt spielen'}: ${featured.titleAr}`}>
          <span className="game-feature__emoji" aria-hidden="true">{featured.emoji}</span>
          <span>
            <small lang="ar" dir="rtl">{featured.kickerAr}</small>
            <strong lang="ar" dir="rtl">{featured.titleAr}</strong>
            <small>{ar ? featured.descAr : featured.descDe}</small>
          </span>
          <span className="button">{ar ? 'العب الآن ←' : 'Jetzt spielen →'}</span>
        </Link>
      </div>
    )}
    <section aria-label={ar ? 'بطاقات مدينة الألعاب' : 'Karten der Spielestadt'}>
      <div className="folder-grid">
        {rest.map((card, i) => (
          <div className="rise-in">
            <Link className="folder-card" data-tone={i % 6} to={`/worlds/games-city/${card.slug}`}
              aria-label={`${ar ? 'العب الآن' : 'Jetzt spielen'}: ${card.titleAr}`}>
              <span className="folder-card__emoji" aria-hidden="true">{card.emoji}</span>
              <small lang="ar" dir="rtl">{card.kickerAr}</small>
              <strong lang="ar" dir="rtl">{card.titleAr}</strong>
              <span className="folder-card__de" lang="de" dir="ltr">{card.titleDe}</span>
              <small>{ar ? card.descAr : card.descDe}</small>
              <span className="folder-card__play">{ar ? 'العب الآن ←' : 'Jetzt spielen →'}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
    <p><Link className="button button--secondary" to="/worlds/games">
      {ar ? 'ألعاب عالم الألعاب الست: ابحث، ذاكرة، مغامرة · Sechs Spiele' : 'Sechs Spiele der Spielewelt · ألعاب عالم الألعاب'}</Link></p>
  </article>;
}
