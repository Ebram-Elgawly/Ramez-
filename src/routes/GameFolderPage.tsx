import { Link, Navigate, useParams } from 'react-router-dom';
import { useApp } from '../app/AppContext';
import { gameFolders } from '../data/gameFolders';
import { LegacyActivitiesPage } from './LegacyActivitiesPage';
import { ListeningPage } from './ListeningPage';

// One folder per game: /worlds/games-city/<slug> shows only that game,
// with a back link to the games-city index — like the old site's
// /adventures/crocodile, /adventures/animal-letters/b, … routes.
export function GameFolderPage() {
  const { gameSlug } = useParams();
  const { locale } = useApp();
  const ar = locale === 'ar';
  const folder = gameFolders.find((g) => g.slug === gameSlug);
  if (!folder) return <Navigate to="/worlds/games-city" replace />;
  return (
    <article className="letters-page">
      <Link className="back-link" to="/worlds/games-city">
        {ar ? '→ مدينة الألعاب · Spielestadt' : '← Spielestadt · مدينة الألعاب'}
      </Link>
      <header className="letters-hero">
        <div>
          <p className="eyebrow">
            <span lang="ar" dir="rtl">{folder.kickerAr}</span>
            {' · '}
            <span lang="de" dir="ltr">{folder.kickerDe}</span>
          </p>
          <h1>
            <span aria-hidden="true">{folder.emoji} </span>
            <span lang="ar" dir="rtl">{folder.titleAr}</span>
            {' · '}
            <span lang="de" dir="ltr">{folder.titleDe}</span>
          </h1>
          <p>{ar ? folder.descAr : folder.descDe}</p>
          <p lang={ar ? 'de' : 'ar'} dir={ar ? 'ltr' : 'rtl'} className="hint">
            {ar ? folder.descDe : folder.descAr}
          </p>
        </div>
      </header>
      {folder.listening
        ? <ListeningPage only={folder.section} embedded />
        : <LegacyActivitiesPage only={folder.section} embedded
            animalLetter={folder.animalLetter} lockAnimal={folder.lockAnimal} />}
      <p>
        <Link className="button button--secondary" to="/worlds/games-city">
          {ar ? '→ كل ألعاب مدينة الألعاب · Alle Spiele' : '← Alle Spiele der Spielestadt · كل الألعاب'}
        </Link>
      </p>
    </article>
  );
}
