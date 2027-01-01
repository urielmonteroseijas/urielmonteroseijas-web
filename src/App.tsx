import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import AnalyticsRouteTracker from './components/AnalyticsRouteTracker';
import Portada from './pages/Portada';

// Rutas secundarias cargadas bajo demanda para aligerar el arranque inicial en móvil
const ObrasBoke = lazy(() => import('./pages/ObrasBoke'));
const NovelaDetail = lazy(() => import('./pages/NovelaDetail'));
const Ensayos = lazy(() => import('./pages/Ensayos'));
const Universo = lazy(() => import('./pages/Universo'));
const Autor = lazy(() => import('./pages/Autor'));
const Enlaces = lazy(() => import('./pages/Enlaces'));
const Archivo = lazy(() => import('./pages/Archivo'));

// El estudio editorial solo existe en local: guarda contra /api/cms, que no se publica.
const Admin = import.meta.env.DEV ? lazy(() => import('./pages/Admin')) : null;

function LegacyNovelRedirect() {
  const { slug } = useParams();
  return <Navigate to={slug ? `/novelas/${slug}` : '/novelas'} replace />;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnalyticsRouteTracker />
      <div className="min-h-screen bg-noir-deep flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Portada />} />
              <Route path="/novelas" element={<ObrasBoke />} />
              <Route path="/novelas/:slug" element={<NovelaDetail />} />
              <Route path="/universo" element={<Universo />} />
              <Route path="/delirios" element={<Ensayos />} />
              <Route path="/autor" element={<Autor />} />
              <Route path="/enlaces" element={<Enlaces />} />
              <Route path="/archivo" element={<Archivo />} />
              {['/admin', '/estudio'].map((path) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    Admin ? (
                      <Admin />
                    ) : (
                      <Navigate to="/" replace />
                    )
                  }
                />
              ))}

              {/* Redirecciones de compatibilidad para rutas anteriores */}
              <Route path="/portal" element={<Navigate to="/" replace />} />
              <Route path="/obras" element={<Navigate to="/novelas" replace />} />
              <Route path="/obras/otras" element={<Navigate to="/novelas" replace />} />
              <Route path="/obras/boke-noir/:slug" element={<LegacyNovelRedirect />} />
              <Route path="/obras/otras/:slug" element={<LegacyNovelRedirect />} />
              <Route path="/mapa" element={<Navigate to="/universo" replace />} />
              <Route path="/ensayos" element={<Navigate to="/delirios" replace />} />
              <Route path="/timeline" element={<Navigate to="/delirios?col=mil-vueltas" replace />} />
              <Route path="/manifiesto" element={<Navigate to="/autor" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
