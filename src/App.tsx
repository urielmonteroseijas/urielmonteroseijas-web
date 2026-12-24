import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import AnalyticsRouteTracker from './components/AnalyticsRouteTracker';
import LandingHome from './pages/LandingHome';
import ObrasBoke from './pages/ObrasBoke';
import NovelaDetail from './pages/NovelaDetail';
import Ensayos from './pages/Ensayos';
import Universo from './pages/Universo';
import Autor from './pages/Autor';
import Enlaces from './pages/Enlaces';
import Archivo from './pages/Archivo';
import Admin from './pages/Admin';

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
          <Routes>
            <Route path="/" element={<LandingHome />} />
            <Route path="/novelas" element={<ObrasBoke />} />
            <Route path="/novelas/:slug" element={<NovelaDetail />} />
            <Route path="/universo" element={<Universo />} />
            <Route path="/delirios" element={<Ensayos />} />
            <Route path="/autor" element={<Autor />} />
            <Route path="/enlaces" element={<Enlaces />} />
            <Route path="/archivo" element={<Archivo />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/estudio" element={<Admin />} />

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
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
