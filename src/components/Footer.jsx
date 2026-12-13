import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { footerLinks, site } from '../data/site.js';
import ArrowButton from './ArrowButton.jsx';
import Logo from './Logo.jsx';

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
        <div className="footer-grid">
          <div>
            <Link to="/contact" className="footer-cta">
              Start a project <span aria-hidden="true">→</span>
            </Link>
            <p className="muted">
              Made with love in {site.location}.
            </p>
            <LocalTime />
            <p className="footer-contact">
              <a className="muted" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="muted" href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
            </p>
          </div>
          <div className="footer-links">
            {footerLinks.filter((l) => l.to || l.href).map((l) => <ArrowButton key={l.label} {...l} />)}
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
