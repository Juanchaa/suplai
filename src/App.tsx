import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import QuienesSomos from './pages/QuienesSomos';
import PorQueElegirnos from './pages/PorQueElegirnos';
import Ventajas from './pages/Ventajas';
import LineasNegocio from './pages/LineasNegocio';
import Sectores from './pages/Sectores';
import Blog from './pages/Blog';
import Contacto from './pages/Contacto';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quienes-somos" element={<QuienesSomos />} />
            <Route path="/por-que-elegirnos" element={<PorQueElegirnos />} />
            <Route path="/ventajas" element={<Ventajas />} />
            <Route path="/lineas-negocio" element={<LineasNegocio />} />
            <Route path="/sectores" element={<Sectores />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
