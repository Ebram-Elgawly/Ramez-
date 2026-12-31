import { Link, NavLink, Outlet } from 'react-router-dom';
import { copy, useApp } from '../app/AppContext';

export function AppShell() {
  const { locale, setLocale, reducedMotion, setReducedMotion, largeText, setLargeText } = useApp();
  const t = copy[locale];
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <header className="site-header">
        <Link className="brand" to="/">
          <span className="brand__mark" aria-hidden="true">ر</span>
          <span className="brand__words"><strong>RAMEZ</strong><small>{t.tagline}</small></span>
        </Link>
        <nav className="site-nav" aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Hauptnavigation'}>
          <NavLink to="/" end>{t.home}</NavLink>
          <NavLink to="/#worlds">{t.worlds}</NavLink>
          <NavLink to="/adults">{t.adults}</NavLink>
        </nav>
        <div className="header-actions">
          <button type="button" className="button button--quiet" onClick={() => setLocale(locale === 'ar' ? 'de' : 'ar')}>
            {t.language}
          </button>
          <details className="settings">
            <summary>{t.settings}</summary>
            <div className="settings__panel">
              <label><input type="checkbox" checked={reducedMotion} onChange={(event) => setReducedMotion(event.target.checked)} /> {t.motion}</label>
              <label><input type="checkbox" checked={largeText} onChange={(event) => setLargeText(event.target.checked)} /> {t.text}</label>
            </div>
          </details>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">
        <div><strong>RAMEZ</strong><p>{t.footer}</p></div>
        <span className="privacy-pill">{t.privacy}</span>
      </footer>
    </div>
  );
}
