import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import IntroLoader from './components/layout/IntroLoader';
import { initLenis, scrollToEl, scrollToTop } from './lib/lenis';
import Home from './pages/Home';
import Services from './pages/Services';
import Service from './pages/Service';
import Work from './pages/Work';
import Project from './pages/Project';
import About from './pages/About';
import Contact from './pages/Contact';
import Insights from './pages/Insights';
import Post from './pages/Post';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

export default function App() {
  const location = useLocation();

  useEffect(() => { initLenis(); }, []);

  // Honour #hash anchors (on load, on route change and on same-page links).
  useEffect(() => {
    if (!location.hash) return;
    const t = setTimeout(() => scrollToEl(document.querySelector(location.hash)), 900);
    return () => clearTimeout(t);
  }, [location.key, location.hash]);

  return (
    <div className="grain">
      <IntroLoader />
      <Header />
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<Service />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<Post />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
