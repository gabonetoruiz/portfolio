import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects.json';
import LoopVideo from '../components/LoopVideo.jsx';
import NotFound from './NotFound.jsx';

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

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} - Gabriel Ruiz`;
    return () => { document.title = 'Gabriel Ruiz Portfolio'; };
  }, [project]);

  if (!project) return <NotFound />;
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article className="page container project">
      <header>
        <h1 className="display">{project.headline}</h1>
        {project.subtitle && <h2 className="project-subtitle">{project.subtitle}</h2>}
        <div className="prose">
          {project.intro.map((b, i) => <Block key={i} block={b} />)}
        </div>
      </header>

      {project.sections.map((s) => (
        <section key={s.heading} className={`split ${s.image ? `image-${s.imageSide}` : 'is-full'}`}>
          <div className="prose">
            <h2 className="title">{s.heading}</h2>
            {s.body.map((b, i) => <Block key={i} block={b} />)}
          </div>
          {s.image && (s.image.endsWith('.mp4')
            ? <LoopVideo src={s.image} />
            : <img src={s.image} alt="" loading="lazy" decoding="async" />)}
        </section>
      ))}

      <div className="gallery">
        {project.gallery.map((column, i) => (
          <div key={i}>
            {column.map((img) => (
              <img key={img.src} src={img.src} alt="" width={img.width} height={img.height} loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </div>

      {project.wide.map((src) => <img key={src} className="wide" src={src} alt="" loading="lazy" />)}

      <nav className="pager">
        {prev ? <Link to={`/work/${prev.slug}`}>‹ {prev.title}</Link> : <span />}
        {next && <Link to={`/work/${next.slug}`}>{next.title} ›</Link>}
      </nav>
    </article>
  );
}
