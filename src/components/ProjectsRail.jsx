import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../motion/openCover.js';
import ProjectCard from './ProjectCard.jsx';

// En escritorio la fila se desplaza en horizontal a medida que haces scroll.
// En móvil (ver CSS) es una lista vertical.
export default function ProjectsRail({ projects }) {
  const wrap = useRef(null);
  const rail = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 810px)');
    const update = () => {
      // Con "reducir movimiento" la fila se desplaza a mano (ver CSS).
      if (!desktop.matches || prefersReducedMotion()) {
        rail.current.style.transform = '';
        return;
      }
      const top = wrap.current.getBoundingClientRect().top;
      const start = window.innerHeight * 0.55;
      const end = window.innerHeight * 0.08;
      const progress = Math.min(1, Math.max(0, (start - top) / (start - end)));
      const distance = Math.max(0, rail.current.scrollWidth - wrap.current.clientWidth + 160);
      rail.current.style.transform = `translateX(${-progress * distance}px)`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div ref={wrap} className="rail-wrap">
      <div ref={rail} className="rail">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  );
}
