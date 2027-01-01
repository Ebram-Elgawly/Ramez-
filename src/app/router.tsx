import { Component, lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { HomePage } from '../routes/HomePage';
// Letters is the core implemented world: import it eagerly so its route can
// never sit on an indefinite Suspense fallback if a lazy chunk is slow or
// fails. Its 28 example-word recordings stay lazy (loaded only on play).
import { LettersPage } from '../routes/LettersPage';

function lazyWithRetry<T extends { default: React.ComponentType }>(load: () => Promise<T>) {
  return lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try { return await load(); } catch (error) {
        lastError = error;
        await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
      }
    }
    throw lastError;
  });
}
const SoundsPage = lazyWithRetry(() => import('../routes/SoundsPage').then((m) => ({ default: m.SoundsPage })));
const WordsPage = lazyWithRetry(() => import('../routes/WordsPage').then((m) => ({ default: m.WordsPage })));
const WritingPage = lazyWithRetry(() => import('../routes/WritingPage').then((m) => ({ default: m.WritingPage })));
const GamesPage = lazyWithRetry(() => import('../routes/GamesPage').then((m) => ({ default: m.GamesPage })));
const GamesCityPage = lazyWithRetry(() => import('../routes/GamesCityPage').then((m) => ({ default: m.GamesCityPage })));
const GameFolderPage = lazyWithRetry(() => import('../routes/GameFolderPage').then((m) => ({ default: m.GameFolderPage })));
const StoriesPage = lazyWithRetry(() => import('../routes/StoriesPage').then((m) => ({ default: m.StoriesPage })));
const ListeningPage = lazyWithRetry(() => import('../routes/ListeningPage').then((m) => ({ default: m.ListeningPage })));
const LegacyActivitiesPage = lazyWithRetry(() => import('../routes/LegacyActivitiesPage').then((m) => ({ default: m.LegacyActivitiesPage })));
const WorldPage = lazyWithRetry(() => import('../routes/WorldPage').then((m) => ({ default: m.WorldPage })));
const AdultsPage = lazyWithRetry(() => import('../routes/AdultsPage').then((m) => ({ default: m.AdultsPage })));
const NotFoundPage = lazyWithRetry(() => import('../routes/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
function Loading() {
  return <div className="route-loading" role="status" aria-live="polite"><p>RAMEZ…</p><p>جارٍ التحميل… · Wird geladen…</p></div>;
}
class RouteErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <div className="route-loading" role="alert">
      <h1>تعذّر تحميل هذه الصفحة · Seite konnte nicht geladen werden</h1>
      <p>تحقق من الاتصال ثم حاول مرة أخرى. · Prüfe die Verbindung und versuche es noch einmal.</p>
      <button type="button" className="button button--primary" onClick={() => window.location.reload()}>إعادة التحميل · Neu laden</button>
    </div>;
  }
}
function lazyRoute(element: ReactNode) {
  return <RouteErrorBoundary><Suspense fallback={<Loading />}>{element}</Suspense></RouteErrorBoundary>;
}
export const router = createBrowserRouter([{
  path: '/', element: <AppShell />, children: [
    { index: true, element: <HomePage /> },
    { path: 'worlds/letters', element: <LettersPage /> },
    { path: 'worlds/sounds', element: lazyRoute(<SoundsPage />) },
    { path: 'worlds/words', element: lazyRoute(<WordsPage />) },
    { path: 'worlds/writing', element: lazyRoute(<WritingPage />) },
    { path: 'worlds/games', element: lazyRoute(<GamesPage />) },
    { path: 'worlds/games-city', element: lazyRoute(<GamesCityPage />) },
    { path: 'worlds/games-city/:gameSlug', element: lazyRoute(<GameFolderPage />) },
    { path: 'worlds/stories', element: lazyRoute(<StoriesPage />) },
    { path: 'worlds/listening', element: lazyRoute(<ListeningPage />) },
    { path: 'worlds/legacy-activities', element: lazyRoute(<LegacyActivitiesPage />) },
    { path: 'worlds/:worldId', element: lazyRoute(<WorldPage />) },
    { path: 'adults', element: lazyRoute(<AdultsPage />) },
    { path: '*', element: lazyRoute(<NotFoundPage />) },
  ],
}]);
