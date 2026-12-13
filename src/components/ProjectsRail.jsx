import { useEffect, useRef } from 'react';
import ProjectCard from './ProjectCard.jsx';
import { loadGsap } from '../motion/lib.js';
import { scrollToY } from '../motion/smooth.js';

// En escritorio el banner y las tarjetas quedan fijos mientras las tarjetas se desplazan en horizontal,
// una por una, con el mismo ritmo que el scroll. La primera tarjeta empieza en el margen
// izquierdo y la última termina exactamente en el margen derecho.
// En móvil (ver CSS) es una lista vertical. Con "reducir movimiento" se desplaza a mano.
export default function ProjectsRail({ projects, children }) {
  const stage = useRef(null);
  const wrap = useRef(null);
  const rail = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    let dead = false;
    let mm = null;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (dead) return;
      const distance = () => Math.max(0, rail.current.scrollWidth - wrap.current.clientWidth);
      mm = gsap.matchMedia();
      mm.add('(min-width: 810px) and (prefers-reduced-motion: no-preference)', () => {
        const tween = gsap.to(rail.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage.current,
            start: 'center center',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true, // la inercia ya la da el scroll suave (Lenis)
            invalidateOnRefresh: true,
            refreshPriority: 1, // se calcula antes que los efectos de más abajo
          },
        });
        trigger.current = tween.scrollTrigger;

        return () => { trigger.current = null; };
      });
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    });
    return () => {
      dead = true;
      mm?.revert();
    };
  }, []);

  // Con Tab, la sección hace el scroll necesario para mostrar la tarjeta enfocada.
  const onFocus = (e) => {
    const st = trigger.current;
    const card = e.target.closest('.rail > *');
    // Solo con teclado: con el mouse, el foco del clic no debe mover la fila.
    if (!st || !card || !e.target.matches(':focus-visible')) return;
    const distance = Math.max(0, rail.current.scrollWidth - wrap.current.clientWidth);
    if (!distance) return;
    // Posición natural de la tarjeta dentro de la fila (la resta cancela el desplazamiento actual).
    const naturalLeft = card.getBoundingClientRect().left - rail.current.getBoundingClientRect().left;
    const progress = Math.min(1, Math.max(0, (naturalLeft - 40) / distance));
    scrollToY(st.start + progress * (st.end - st.start), { immediate: true });
  };

  return (
    <div ref={stage} className="rail-stage">
      {children}
      <div ref={wrap} className="rail-wrap" onFocus={onFocus}>
        <div ref={rail} className="rail">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </div>
    </div>
  );
}
