import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom';
import { loadProgress } from '../learning/engine';
import { copy, useApp } from '../app/AppContext';

export function AppShell() {
  const { locale, setLocale, reducedMotion, setReducedMotion, largeText, setLargeText } = useApp();
  const t = copy[locale];
  const location = useLocation();
  const navigationType = useNavigationType();
  const initialLocationKey = useRef(location.key);
  const stars = Math.min(loadProgress().discovered.length, 28);
  useEffect(() => {
    if (!location.hash) return;
    // On Back/Forward, ScrollRestoration owns the position; only honour the hash on first load or a fresh navigation.
    if (navigationType === 'POP' && location.key !== initialLocationKey.current) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash, location.key, location.pathname, navigationType, reducedMotion]);
  return (
    <div className="app-shell">
      <ScrollRestoration />
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <header className="site-header">
        <Link className="brand" to="/">
          <span className="brand__mark" aria-hidden="true">ر</span>
          <span className="brand__words"><strong>RAMEZ</strong><small>{t.tagline}</small></span>
        </Link>
        <nav className="site-nav" aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Hauptnavigation'}>
          <NavLink to="/" end>{t.home}</NavLink>
          <NavLink to="/#worlds">{t.worlds}</NavLink>
          <NavLink to="/worlds/games-city">{locale === 'ar' ? 'مدينة الألعاب' : 'Spielestadt'}</NavLink>
          <NavLink to="/adults">{t.adults}</NavLink>
        </nav>
        <Link className="stars-pill" to="/worlds/letters" aria-label={locale === 'ar' ? `${stars}/٢٨ نجومك: اكتشفت ${stars} من ٢٨ حرفًا` : `${stars}/٢٨ Deine Sterne: ${stars} von 28 Buchstaben`}>
            <span aria-hidden="true">⭐</span> {stars}/٢٨
          </Link>
        <div className="header-actions">
          <button type="button" className="button button--quiet language-button" aria-label={t.language} onClick={() => setLocale(locale === 'ar' ? 'de' : 'ar')}>
            <svg className="language-button__icon" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>
            <span>{t.language}</span>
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
      <main id="main-content" tabIndex={-1}>
        <div key={location.pathname} className="page-enter"><Outlet /></div>
      </main>
      <footer className="site-footer">
        <div><strong>RAMEZ</strong><p>{t.footer}</p></div>
        <span className="privacy-pill">{t.privacy}</span>
      </footer>
      <nav className="tab-bar" aria-label={locale === 'ar' ? 'التنقل السريع' : 'Schnellnavigation'}>
        <NavLink to="/" end><span className="tab-icon" aria-hidden="true">🏠</span>{t.home}</NavLink>
        <NavLink to="/worlds/letters"><span className="tab-icon" aria-hidden="true">🔤</span>{locale === 'ar' ? 'الحروف' : 'Buchstaben'}</NavLink>
        <NavLink to="/worlds/games-city"><span className="tab-icon" aria-hidden="true">🎈</span>{locale === 'ar' ? 'الألعاب' : 'Spiele'}</NavLink>
        <NavLink to="/adults"><span className="tab-icon" aria-hidden="true">👨‍🏫</span>{t.adults}</NavLink>
      </nav>
    </div>
  );
}
