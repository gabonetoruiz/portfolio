import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { nav, site } from '../data/site.js';
import Logo from './Logo.jsx';

// Se oculta al bajar y reaparece al subir.
export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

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

  return (
    <header className={`header ${hidden && !open ? 'is-hidden' : ''}`}>
      <div className={`navbar ${open ? 'is-open' : ''}`}>
        <div className="navbar-top">
          <Link to="/" className="navbar-brand" aria-label="Home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <p className="navbar-tagline">{site.tagline}</p>
          <nav className="navbar-links">
            {nav.map((item) => (
              <Link key={item.to} to={item.to}>{item.label}</Link>
            ))}
          </nav>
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
            <nav className="navbar-menu">
              {nav.map((item, i) => (
                <Link key={item.to} to={item.to} style={{ '--i': i }} onClick={() => setOpen(false)}>{item.label}</Link>
              ))}
              <p className="copyright">{site.copyright}</p>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
