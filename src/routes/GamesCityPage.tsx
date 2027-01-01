import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { gameFolders, type GameFolder } from '../data/gameFolders';
import { animalGames } from '../data/legacyActivities';
import { HunterPortraitSvg } from '../components/HunterCharacters';

// Exact-parity games city: mirrors the old «حروفي» games section order and
// look — cream page, dark-green heading, wide teal/green adventure cards
// with icon tiles and a yellow «العب الآن ←» button, the 28-card animal
// garden, heroes, then the remaining games as wide section cards in the
// old order. Each card still opens that game's own folder route.
function WideCard({ card, ar, hero = false }: { card: GameFolder; ar: boolean; hero?: boolean }) {
  return (
    <Link className={`legacy-wide-card${hero ? ' legacy-wide-card--hero' : ''}`}
      data-testid="game-folder-card"
      to={`/worlds/games-city/${card.slug}`}
>
      <span className="legacy-wide-card__tiles" aria-hidden="true">
        {card.slug === 'crocodile' || card.slug === 'duck' || card.slug === 'fox'
          ? <span className="legacy-wide-card__hunter"><HunterPortraitSvg letter={card.slug === 'crocodile' ? 'ت' : card.slug === 'duck' ? 'ب' : 'ث'} /></span>
          : <span>{card.emoji}</span>}
        <span>{card.slug === 'crocodile' ? '٢٨' : card.slug === 'heroes' ? '⚽' : '⭐'}</span>
        <span>{card.slug === 'duck' ? 'ب' : card.slug === 'fox' ? 'ث' : '🎈'}</span>
      </span>
      <span className="legacy-wide-card__text">
        <small lang="ar" dir="rtl">{card.kickerAr}</small>
        <strong lang="ar" dir="rtl">{card.titleAr}</strong>
        <small>{ar ? card.descAr : card.descDe}</small>
        <small lang={ar ? 'de' : 'ar'} dir={ar ? 'ltr' : 'rtl'}>{ar ? card.descDe : card.descAr}</small>
      </span>
      <span className="legacy-play-button">{ar ? 'العب الآن ←' : 'Jetzt spielen →'}</span>
    </Link>
  );
}

export function GamesCityPage() {
  const { locale } = useApp();
  const ar = locale === 'ar';
  const bySlug = (slug: string) => gameFolders.find((g) => g.slug === slug)!;
  const firstThree = ['crocodile', 'duck', 'fox'].map(bySlug);
  const heroes = bySlug('heroes');
  const rest = gameFolders.filter((g) =>
    !['crocodile', 'duck', 'fox', 'animal-garden', 'heroes'].includes(g.slug));
  return <article className="letters-page legacy-games-page">
    <Link className="back-link" to="/worlds/games">{ar ? '→ عالم الألعاب' : '← Spielewelt'}</Link>
    <header className="legacy-games-head">
      <p className="eyebrow">{ar ? 'أَلْعَابٌ وَاكْتِشَاف · SPIELEN' : 'SPIELEN · أَلْعَابٌ وَاكْتِشَاف'}</p>
      <h1>{ar ? 'هَيَّا نَلْعَب! 🎈' : 'هَيَّا نَلْعَب! 🎈 · Lass uns spielen!'}</h1>
      <p>{ar
        ? 'شاهد الصورة، واختر الحرف المناسب، واجمع النجوم! Schau dir das Bild an, finde den passenden Buchstaben und sammle Sterne.'
        : 'Schau dir das Bild an, finde den passenden Buchstaben und sammle Sterne. شاهد الصورة، واختر الحرف المناسب، واجمع النجوم!'}</p>
      <p className="legacy-games-city-name">{ar ? 'مدينة الألعاب 🎯' : 'Spielestadt · مدينة الألعاب 🎯'}</p>
    </header>

    <section aria-label={ar ? 'ألعاب الصيد الأولى' : 'Die ersten Fangspiele'} className="legacy-wide-list">
      {firstThree.map((card) => <WideCard key={card.slug} card={card} ar={ar} hero />)}
    </section>

    <section className="legacy-garden" aria-labelledby="legacy-garden-title">
      <h2 id="legacy-garden-title"><span aria-hidden="true">🐾 </span><span>{ar ? 'حديقة الحيوانات والحروف' : 'Tiergarten der Buchstaben'}</span></h2>
      <p>{ar ? 'اختر حرفًا واكتشف صديقه من عالم الحيوانات' : 'Wähle einen Buchstaben und entdecke sein Tier · اختر حرفًا واكتشف صديقه'}</p>
      <div className="legacy-garden-grid">
        {animalGames.map((game) => (
          <Link key={game.letter} className="legacy-garden-card"
            to={`/worlds/games-city/animal-garden?letter=${encodeURIComponent(game.letter)}`}
>
            <strong lang="ar" dir="rtl">{game.letter}</strong>
            <span className="legacy-garden-animal" aria-hidden="true"><HunterPortraitSvg letter={game.letter} /></span>
            <small lang="ar" dir="rtl">{game.animalAr}</small>
            <span className="sr-only">{ar ? ` — العب: ${game.animalAr} وحرف ${game.letterNameAr}` : ` — Spielen: ${game.animalDe}`}</span>
          </Link>
        ))}
      </div>
      <p><Link className="legacy-play-button legacy-play-button--inline" data-testid="game-folder-card"
        to="/worlds/games-city/animal-garden"
>
        {ar ? 'العب الآن ← حديقة الحيوانات والحروف' : 'Jetzt spielen → Tiergarten'}</Link></p>
    </section>

    <section aria-label={ar ? 'أبطال الحروف' : 'Buchstaben-Helden'} className="legacy-wide-list">
      <WideCard card={heroes} ar={ar} hero />
    </section>

    <section aria-label={ar ? 'بقية ألعاب مدينة الألعاب' : 'Weitere Spiele'} className="legacy-wide-list">
      {rest.map((card) => <WideCard key={card.slug} card={card} ar={ar} />)}
    </section>

    <p><Link className="button button--secondary" to="/worlds/games">
      {ar ? 'ألعاب عالم الألعاب الست: ابحث، ذاكرة، مغامرة · Sechs Spiele' : 'Sechs Spiele der Spielewelt · ألعاب عالم الألعاب'}</Link></p>
  </article>;
}
