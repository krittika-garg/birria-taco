import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

const live = /^\/scooch\/live(\/|$)/.test(location.pathname);
const preview = !live && /^\/scooch(\/|$)/.test(location.pathname);
const Scooch = lazy(() => import('./scooch/Scooch'));
const App = lazy(async () => {
  if (!live) await import('./styles.css');
  const app = await import('./App');
  if (live) await import('./scooch/live/live.css');
  return app;
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<p role="status">Loading…</p>}>
      {preview ? <BrowserRouter><Scooch /></BrowserRouter> : <App live={live} />}
    </Suspense>
  </StrictMode>,
);
