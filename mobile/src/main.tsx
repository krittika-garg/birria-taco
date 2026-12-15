import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

const preview = /^\/scooch(\/|$)/.test(location.pathname);
const Scooch = lazy(() => import('./scooch/Scooch'));
const App = lazy(async () => {
  await import('./styles.css');
  return import('./App');
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<p role="status">Loading…</p>}>
      {preview ? <BrowserRouter><Scooch /></BrowserRouter> : <App />}
    </Suspense>
  </StrictMode>,
);
