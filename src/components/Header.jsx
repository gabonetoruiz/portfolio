import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { nav, site } from '../data/site.js';
import Logo from './Logo.jsx';
import { Arrow } from './ArrowButton.jsx';
import { navPill } from '../motion/navPill.js';

// Se oculta al bajar y reaparece al subir.
export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const links = useRef(null);
  const dockLinks = useRef(null);
  const showDock = hidden && !open;

  useEffect(() => navPill(links.current), []);
  useEffect(() => navPill(dockLinks.current), []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (e) => !e.target.closest('.navbar') && close();
    window.addEventListener('pointerdown', outside);
    window.addEventListener('scroll', close, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', outside);
      window.removeEventListener('scroll', close);
    };
  }, [open]);

  return (
    <>
    <header className={`header ${hidden && !open ? 'is-hidden' : ''}`}>
      <div className={`navbar ${open ? 'is-open' : ''}`}>
        <div className="navbar-top">
          <Link to="/" className="navbar-brand" aria-label="Home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <p className="navbar-tagline">{site.headerTagline}</p>
          <nav ref={links} className="navbar-links" aria-label="Main">
            {nav.map((item) => (
              <Link key={item.to} to={item.to}>{item.label}</Link>
            ))}
          </nav>
          <Link to="/contact" className="navbar-cta" onClick={() => setOpen(false)}>Start a project <Arrow /></Link>
          <button
            className="navbar-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span /><span />
          </button>
        </div>
        <div className="navbar-drawer">
          <div className="navbar-drawer-clip">
            <nav className="navbar-menu" aria-label="Menu">
              {nav.map((item, i) => (
                <Link key={item.to} to={item.to} style={{ '--i': i }} onClick={() => setOpen(false)}>{item.label}</Link>
              ))}
              <p className="copyright">{site.copyright}</p>
            </nav>
          </div>
        </div>
      </div>
    </header>
    {/* Menú flotante: aparece cuando el header se oculta al bajar, para no perder la navegación */}
    <div className={`dock ${showDock ? 'is-visible' : ''}`} inert={!showDock}>
      <Link to="/" className="dock-brand" aria-label="Home"><Logo /></Link>
      <nav ref={dockLinks} className="dock-links" aria-label="Quick menu">
        {nav.map((item) => (
          <Link key={item.to} to={item.to}>{item.label}</Link>
        ))}
        <Link to="/contact" className="dock-cta">Start a project</Link>
      </nav>
    </div>
    </>
  );
}
