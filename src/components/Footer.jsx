import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { footerLinks, site } from '../data/site.js';
import ArrowButton from './ArrowButton.jsx';
import Logo from './Logo.jsx';
import letters from '../assets/hero/name-letters.svg';
import star from '../assets/hero/name-star-red.svg';

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="local-time">
      <span className="local-time-label">Local time</span>
      <span className="rule" aria-hidden="true" />
      <time>{now.toLocaleTimeString('en-US', { timeZone: site.timeZone, hour: '2-digit', minute: '2-digit' })}</time>
    </p>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* El SVG del nombre del hero, estático y en un recuadro. La estrella va en el rojo original (en el hero es cian para dar contraste). */}
        <div className="footer-name" aria-hidden="true">
          <img src={letters} alt="" width="3080" height="360" />
          <img className="footer-name-star" src={star} alt="" width="3080" height="360" />
        </div>
        <div className="footer-grid">
          <div>
            <Link to="/contact" className="footer-cta">
              Start a project <span aria-hidden="true">→</span>
            </Link>
            <p className="muted">
              Made with love in {site.location}.
            </p>
            <LocalTime />
          </div>
          <div className="footer-aside">
            <div className="footer-links">
              {footerLinks.filter((l) => l.to || l.href).map((l) => <ArrowButton key={l.label} {...l} />)}
            </div>
            <p className="footer-contact">
              <a className="muted" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="muted" href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">{site.copyright}</p>
          <Link to="/" aria-label="Home"><Logo /></Link>
        </div>
      </div>
    </footer>
  );
}
