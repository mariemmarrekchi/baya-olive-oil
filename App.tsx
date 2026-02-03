
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Expertise from './pages/Expertise';
import Objectives from './pages/Objectives';
import CategoryDetail from './pages/CategoryDetail';
import CertificationsPage from './pages/CertificationsPage';
import Media from './pages/Media';
import Contact from './pages/Contact';
import Recipes from './pages/Recipes';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/expertise" element={<Expertise />} />
            <Route path="/objectives" element={<Objectives />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/oils/:slug" element={<CategoryDetail />} />
            <Route path="/quality" element={<CertificationsPage />} />
            <Route path="/media" element={<Media />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
