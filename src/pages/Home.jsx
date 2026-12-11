import { useEffect, useRef } from 'react';
import projects from '../data/projects.json';
import { staggerIn } from '../motion/stagger.js';
import { aboutSnap } from '../motion/aboutSnap.js';
import { clients, homeAbout, quote, site, testimonials } from '../data/site.js';
import ArrowButton from '../components/ArrowButton.jsx';
import HeroVideo from '../components/HeroVideo.jsx';
import LogoMarquee from '../components/LogoMarquee.jsx';
import Marquee from '../components/Marquee.jsx';
import ProjectsRail from '../components/ProjectsRail.jsx';

export default function Home() {
  const list = useRef(null);
  const about = useRef(null);
  useEffect(() => staggerIn(list.current), []);
  useEffect(() => aboutSnap(about.current), []);

  return (
    <>
      <section className="hero">
        <h1 className="sr-only">Gabriel Ruiz, {site.headerTagline}</h1>
        <Marquee className="hero-name" duration={60} gap={10} repeat={1}>
          <img src="/images/name.svg" alt="" width="3079" height="360" />
        </Marquee>
        <HeroVideo />
        <a
          className="scroll-down"
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
            document.getElementById('about').focus({ preventScroll: true });
          }}
        >
          {/* Recuadro y flecha en un mismo SVG, con el grosor del trazo de la tipografía */}
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <rect x="1.05" y="1.05" width="19.9" height="19.9" rx="4" />
            <path d="M11 5.5v10.5M6.5 11.5 11 16l4.5-4.5" />
          </svg>
          Scroll Down
        </a>
      </section>

      <section ref={about} className="intro" id="about" tabIndex={-1}>
        <div className="container intro-grid">
          <h2 className="display">About</h2>
          <div>
            <p className="intro-text intro-lead">{homeAbout.lead}</p>
            {homeAbout.paragraphs.map((p) => <p key={p} className="intro-text">{p}</p>)}
            <p className="intro-kicker">{homeAbout.kicker}</p>
            <div className="job">
              <img src="/images/about/glassdoor.webp" alt="" width="48" height="48" loading="lazy" />
              <p>
                <strong>{homeAbout.role}</strong>
                <span className="muted">{homeAbout.company}</span>
              </p>
            </div>
            <ArrowButton label={homeAbout.cta} to="/contact" />
          </div>
        </div>
      </section>

      <section className="projects">
        <div className="container">
          <ProjectsRail projects={projects}>
            <h2 className="sr-only">Projects</h2>
            <div className="projects-banner" aria-hidden="true">
              <Marquee duration={14}>
                <span className="projects-word">PROJECTS 🔥</span>
              </Marquee>
            </div>
          </ProjectsRail>
          <h2 className="subhead clients-title">Teams I’ve worked with</h2>
          <LogoMarquee logos={clients.map((c) => ({ src: c.src, alt: c.name, width: c.width, height: c.height }))} />
        </div>
      </section>

      <section className="testimonials">
        <div className="container testimonials-grid">
          <div className="testimonials-left">
            <h2 className="sr-only">Testimonials</h2>
            <blockquote>
              <p className="title">{quote.text}</p>
              <footer className="quote-author">⎯ &nbsp;&nbsp;{quote.author}</footer>
            </blockquote>
            <Marquee className="testimonials-ticker" duration={12} gap={24} repeat={3} hidden>
              <img src="/images/testimonials/ticker.webp" alt="" width="96" height="96" />
              <span>TESTIMONIALS</span>
            </Marquee>
          </div>
          <ul ref={list} className="testimonials-list">
            {testimonials.map((t) => (
              <li key={t.name}>
                <p>{t.text}</p>
                <div className="person">
                  <p>
                    <strong>{t.name}</strong>
                    <span className="muted">{t.role} @ {t.company}</span>
                  </p>
                  <img src={t.avatar} alt="" width="48" height="48" loading="lazy" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
