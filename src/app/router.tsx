import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { HomePage } from '../routes/HomePage';

const LettersPage = lazy(() => import('../routes/LettersPage').then((m) => ({ default: m.LettersPage })));
const WorldPage = lazy(() => import('../routes/WorldPage').then((module) => ({ default: module.WorldPage })));
const AdultsPage = lazy(() => import('../routes/AdultsPage').then((module) => ({ default: module.AdultsPage })));
const NotFoundPage = lazy(() => import('../routes/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));

function Loading() {
  return <p className="route-loading" role="status">RAMEZ…</p>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'worlds/letters', element: <Suspense fallback={<Loading />}><LettersPage /></Suspense> },
      { path: 'worlds/:worldId', element: <Suspense fallback={<Loading />}><WorldPage /></Suspense> },
      { path: 'adults', element: <Suspense fallback={<Loading />}><AdultsPage /></Suspense> },
      { path: '*', element: <Suspense fallback={<Loading />}><NotFoundPage /></Suspense> },
    ],
  },
]);
