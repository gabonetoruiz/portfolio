import { useEffect, useRef } from 'react';
import { loadGsap, motionAllowed } from '../motion/lib.js';

// Cinta de logos con GSAP: avanza despacio, se acelera al pasar el mouse y se
// desvanece en los bordes. Con "reducir movimiento" los logos quedan en una grilla fija.
// logos: [{ src, alt, width, height }]
export default function LogoMarquee({ logos, gap = 80, duration = 80, durationOnHover = 25, reverse = true }) {
  const root = useRef(null);
  const track = useRef(null);
  const animated = motionAllowed();

  useEffect(() => {
    if (!animated) return;
    const el = track.current;
    let dead = false;
    let g = null;
    let tween = null;
    let ro = null;
    let io = null;
    let visible = true;
    const cleanups = [];

    loadGsap().then(({ gsap }) => {
      if (dead) return;
      g = gsap;
      const build = () => {
        const half = (el.scrollWidth + gap) / 2; // un ciclo = una copia de los logos + su separación
        const progress = tween?.progress() ?? 0;
        const timeScale = tween?.timeScale() ?? 1;
        tween?.kill();
        tween = gsap.fromTo(
          el,
          { x: reverse ? -half : 0 },
          { x: reverse ? 0 : -half, duration, ease: 'none', repeat: -1 },
        );
        tween.progress(progress).timeScale(timeScale);
        if (!visible) tween.pause();
      };
      build();

      // Cambia de velocidad con suavidad, no de golpe.
      const speed = (value) => gsap.to(tween, { timeScale: value, duration: 0.6, ease: 'power2.out', overwrite: true });
      const enter = () => speed(duration / durationOnHover);
      const leave = () => speed(1);
      root.current.addEventListener('pointerenter', enter);
      root.current.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        root.current?.removeEventListener('pointerenter', enter);
        root.current?.removeEventListener('pointerleave', leave);
      });

      ro = new ResizeObserver(build);
      ro.observe(el);
      // No animar lo que no se ve.
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) tween.resume(); else tween.pause();
      });
      io.observe(root.current);
    });

    return () => {
      dead = true;
      tween?.kill();
      g?.killTweensOf(tween);
      ro?.disconnect();
      io?.disconnect();
      cleanups.forEach((fn) => fn());
      el.style.transform = '';
    };
  }, [animated, gap, duration, durationOnHover, reverse]);

  const list = (hidden) => logos.map((l) => (
    <img key={`${l.alt}${hidden ? '-copy' : ''}`} src={l.src} alt={hidden ? '' : l.alt} width={l.width} height={l.height} draggable="false" />
  ));

  return (
    <div ref={root} className={`logo-marquee ${animated ? '' : 'is-static'}`}>
      <div ref={track} className="logo-track" style={{ gap }}>
        {list(false)}
        {animated && <span className="logo-copy" aria-hidden="true" style={{ display: 'contents' }}>{list(true)}</span>}
      </div>
    </div>
  );
}
