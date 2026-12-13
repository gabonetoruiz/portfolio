import { useEffect, useRef } from 'react';
import projects from '../data/projects.json';
import { staggerIn } from '../motion/stagger.js';
import { aboutSnap } from '../motion/aboutSnap.js';
import { clients, homeAbout, quote, site, testimonials } from '../data/site.js';
import ArrowButton from '../components/ArrowButton.jsx';
import Hero from '../components/Hero.jsx';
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
      <Hero />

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
