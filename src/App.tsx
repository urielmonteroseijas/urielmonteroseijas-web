import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import ObrasBoke from './pages/ObrasBoke';
import NovelaBokeDetail from './pages/NovelaBokeDetail';
import NovelaOtraDetail from './pages/NovelaOtraDetail';
import Timeline from './pages/Timeline';
import Universo from './pages/Universo';
import Autor from './pages/Autor';
import Manifiesto from './pages/Manifiesto';
import Archivo from './pages/Archivo';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-noir-deep flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/obras" element={<ObrasBoke />} />
            <Route path="/obras/otras" element={<Navigate to="/obras" replace />} />
            <Route path="/obras/boke-noir/:slug" element={<NovelaBokeDetail />} />
            <Route path="/obras/otras/:slug" element={<NovelaOtraDetail />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/mapa" element={<Universo />} />
            <Route path="/universo" element={<Navigate to="/mapa" replace />} />
            <Route path="/archivo" element={<Archivo />} />
            <Route path="/autor" element={<Autor />} />
            <Route path="/manifiesto" element={<Manifiesto />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
