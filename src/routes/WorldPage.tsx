import { Link, useParams } from 'react-router-dom';
import { copy, useApp } from '../app/AppContext';
import { Mascot } from '../components/Mascot';
import { getWorld, levels } from '../data/content';
import { NotFoundPage } from './NotFoundPage';

export function WorldPage() {
  const { worldId } = useParams();
  const { locale } = useApp();
  const t = copy[locale];
  const world = getWorld(worldId);
  if (!world) return <NotFoundPage />;

  return (
    <article className={`world-page world-page--${world.accent}`}>
      <Link className="back-link" to="/#worlds">{locale === 'ar' ? '→' : '←'} {t.back}</Link>
      <div className="world-hero">
        <div>
          <p className="eyebrow">{t.phase} {world.phase} · {t.soon}</p>
          <h1>{world.title[locale]}</h1>
          <p className="world-hero__lead">{world.description[locale]}</p>
          <div className="level-pills" aria-label={locale === 'ar' ? 'المستويات المناسبة' : 'Passende Wege'}>
            {world.levels.map((id) => <span key={id}>{levels.find((item) => item.id === id)?.name[locale]}</span>)}
          </div>
        </div>
        <div className="world-hero__glyph" aria-hidden="true">{world.glyph}</div>
      </div>
      <section className="world-panel" aria-labelledby="objective-title">
        <div>
          <h2 id="objective-title">{locale === 'ar' ? 'هدف هذا العالم' : 'Ziel dieser Welt'}</h2>
          <p>{world.objective[locale]}</p>
          <h3>{locale === 'ar' ? 'أنشطة مخططة' : 'Geplante Aktivitäten'}</h3>
          <ul className="activity-list">
            {world.activities.map((activity) => <li key={activity.ar}>{activity[locale]}</li>)}
          </ul>
          <p className="honest-note">
            {locale === 'ar'
              ? 'هذه صفحة أساس حقيقية من Phase 1؛ النشاط التعليمي الكامل لم يُبنَ بعد ولن نتظاهر بأنه يعمل.'
              : 'Dies ist eine echte Phase-1-Grundseite; die vollständige Lernaktivität ist noch nicht gebaut und wird nicht vorgetäuscht.'}
          </p>
        </div>
        <Mascot label={locale === 'ar' ? 'رامي يرشدك في هذا العالم' : 'Rami führt dich durch diese Welt'} />
      </section>
    </article>
  );
}
