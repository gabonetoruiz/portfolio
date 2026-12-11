import projects from '../data/projects.json';
import { clients, homeAbout, quote, testimonials } from '../data/site.js';
import ArrowButton from '../components/ArrowButton.jsx';
import HeroVideo from '../components/HeroVideo.jsx';
import Marquee from '../components/Marquee.jsx';
import ProjectsRail from '../components/ProjectsRail.jsx';

export default function Home() {
  return (
    <>
      <section className="hero">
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
          }}
        >
          <span className="scroll-down-icon" aria-hidden="true">↓</span> Scroll Down
        </a>
      </section>

      <section className="intro" id="about">
        <div className="container intro-grid">
          <h1 className="display">About</h1>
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
          <div className="projects-banner">
            <Marquee duration={14}>
              <span className="projects-word">PROJECTS 🔥</span>
            </Marquee>
          </div>
          <ProjectsRail projects={projects} />
          <h2 className="subhead clients-title">Teams I’ve worked with</h2>
          <Marquee className="clients" duration={35} gap={80} repeat={1}>
            {clients.map((c) => <img key={c.src} src={c.src} alt="" width={c.width} height={c.height} />)}
          </Marquee>
        </div>
      </section>

      <section className="testimonials">
        <div className="container testimonials-grid">
          <div className="testimonials-left">
            <blockquote>
              <p className="title">{quote.text}</p>
              <footer className="quote-author">⎯ &nbsp;&nbsp;{quote.author}</footer>
            </blockquote>
            <Marquee className="testimonials-ticker" duration={12} gap={24} repeat={3}>
              <img src="/images/testimonials/ticker.webp" alt="" width="96" height="96" />
              <span>TESTIMONIALS</span>
            </Marquee>
          </div>
          <ul className="testimonials-list">
            {testimonials.map((t) => (
              <li key={t.name}>
                <p>{t.text}</p>
                <div className="person">
                  <p>
                    <strong>{t.name}</strong>
                    <span className="muted">{t.role} @ {t.company}</span>
                  </p>
                  <img src={t.avatar} alt={t.name} width="48" height="48" loading="lazy" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
