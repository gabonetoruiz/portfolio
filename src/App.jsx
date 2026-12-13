import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Cursor from './components/Cursor.jsx';
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import Project from './pages/Project.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import projects from './data/projects.json';
import { getMeta } from './data/seo.js';
import { scrollToY, startSmooth } from './motion/smooth.js';

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => { startSmooth(); }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    scrollToY(0, { immediate: true });

    const { title, description } = getMeta(pathname, projects);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m.focus({ preventScroll: true }); m.scrollIntoView(); }}>Skip to content</a>
      <Header key={pathname} />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
