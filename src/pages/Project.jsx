import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects.json';
import LoopVideo from '../components/LoopVideo.jsx';
import NotFound from './NotFound.jsx';
import { staggerIn } from '../motion/stagger.js';
import { scrollToY } from '../motion/smooth.js';

// El HTML viene de nuestro propio projects.json (permite <strong>, <a>, etc.).
const Block = ({ block }) =>
  block.type === 'list' ? (
    <ul>{block.items.map((item) => <li key={item} dangerouslySetInnerHTML={{ __html: item }} />)}</ul>
  ) : (
    <p dangerouslySetInnerHTML={{ __html: block.html }} />
  );

export default function Project() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const page = useRef(null);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} - Gabriel Ruiz`;
    return () => { document.title = 'Gabriel Ruiz Portfolio'; };
  }, [project]);

  // Cada bloque entra cuando llega a la pantalla; las imágenes de la galería, una por una.
  useEffect(() => {
    if (!project) return;
    const lists = [page.current.querySelector('.project-body'), ...page.current.querySelectorAll('.gallery > div')];
    const stops = lists.map((list) => staggerIn(list));
    return () => stops.forEach((stop) => stop());
  }, [project]);

  if (!project) return <NotFound />;
  const prev = projects[index - 1];
  const next = projects[index + 1];

  const name = project.name || project.title;

  return (
    <article ref={page} className="project">
      {/* Apertura a pantalla completa: imagen o video propios (`hero`), o el logo sobre el crema de la transición. */}
      <section className="project-hero" aria-label={`${name}, project opening`}>
        {project.hero ? (
          project.hero.endsWith('.mp4')
            ? <LoopVideo src={project.hero} label={`${name}, project opening`} />
            : <img src={project.hero} alt={`${name}, project opening`} fetchpriority="high" decoding="async" />
        ) : (
          <img className="is-logo" src={project.cover} alt={`${name} logo`} fetchpriority="high" decoding="async" />
        )}
        <button type="button" className="scroll-down is-icon" aria-label="Scroll to project details" onClick={() => scrollToY(window.innerHeight)}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <rect x="1.05" y="1.05" width="19.9" height="19.9" rx="4" />
            <path d="M11 5.5v10.5M6.5 11.5 11 16l4.5-4.5" />
          </svg>
        </button>
      </section>

      <div className="page container project-main">
      <header>
        <h1 className="display">{project.headline}</h1>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p className="project-meta">
          <span>{project.year}</span>
          <span>{project.tags.join(' / ')}</span>
        </p>
        <div className="prose">
          {project.intro.map((b, i) => <Block key={i} block={b} />)}
        </div>
      </header>

      <div className="project-body">
        {project.sections.map((s) => (
          <section key={s.heading} className={`split ${s.image ? `image-${s.imageSide}` : 'is-full'}`}>
            <div className="prose">
              <h2 className="title">{s.heading}</h2>
              {s.body.map((b, i) => <Block key={i} block={b} />)}
            </div>
            {s.image && (s.image.endsWith('.mp4')
              ? <LoopVideo src={s.image} label={s.imageAlt || `${name}: ${s.heading}`} ratio={s.imageWidth && s.imageHeight ? `${s.imageWidth} / ${s.imageHeight}` : undefined} />
              : <img src={s.image} alt={s.imageAlt || `${name}: ${s.heading}`} width={s.imageWidth} height={s.imageHeight} loading="lazy" decoding="async" />)}
          </section>
        ))}
      </div>

      <div className="gallery">
        {project.gallery.map((column, i) => (
          <div key={i}>
            {column.map((img, j) => (
              <img key={img.src} src={img.src} alt={img.alt || `${name}, screen ${i + 1}.${j + 1}`} width={img.width} height={img.height} loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </div>

      {project.wide.map((img) => (
        <img key={img.src} className="wide" src={img.src} alt={img.alt || `${name}, overview`} width={img.width} height={img.height} loading="lazy" decoding="async" />
      ))}

      <nav className="pager" aria-label="More projects">
        {prev ? (
          <Link to={`/work/${prev.slug}`} rel="prev">
            <span className="pager-label">Previous</span>
            <span className="pager-name">{prev.name || prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link to={`/work/${next.slug}`} rel="next">
            <span className="pager-label">Next</span>
            <span className="pager-name">{next.name || next.title}</span>
          </Link>
        )}
      </nav>
      </div>
    </article>
  );
}
