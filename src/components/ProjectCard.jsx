import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cardHover, resetCard } from '../motion/cardHover.js';
import { openCover, prefersReducedMotion } from '../motion/openCover.js';
import Reveal from './Reveal.jsx';

// `detailed` (página Work): usa el nombre corto y suma debajo los servicios del proyecto.
export default function ProjectCard({ project, className = '', eager = false, detailed = false }) {
  const navigate = useNavigate();
  const to = `/work/${project.slug}`;
  const link = useRef(null);

  useEffect(() => cardHover(link.current), []);

  const onClick = (e) => {
    // Cmd/Ctrl+clic y similares siguen abriendo en otra pestaña.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (prefersReducedMotion()) return;
    e.preventDefault();
    resetCard(e.currentTarget);
    openCover(e.currentTarget.querySelector('img'), () => navigate(to));
  };

  return (
    <Reveal className={className}>
      <Link ref={link} to={to} className={`card ${detailed ? 'card-detailed' : ''}`} onClick={onClick}>
        <img src={project.cover} alt={project.title} width="1200" height="1200" loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span className="card-meta">
          <span>{detailed && project.name ? project.name : project.title}</span>
          <span className="muted">{project.year}</span>
        </span>
        {detailed && project.tags && <span className="card-tags">{project.tags.join(' / ')}</span>}
      </Link>
    </Reveal>
  );
}
