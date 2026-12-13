// Retrato con desfase de impresión (rojo/cian) y ráfagas de glitch con GSAP, a saltos de 1/12 s.
import { useEffect, useRef } from 'react';
import { loadGsap, motionAllowed } from '../motion/lib.js';
import portrait from '../assets/hero/portrait.webp';

const FRAME = 1 / 12;

export default function GlitchPortrait() {
  const ref = useRef(null);

  useEffect(() => {
    if (!motionAllowed()) return undefined;
    const root = ref.current;
    let cancelled = false;
    let gsap = null;
    let next = null;
    let burst = null;

    const q = (s) => root.querySelectorAll(s);
    const glitch = () => {
      next?.kill();
      next = gsap.delayedCall(gsap.utils.random(2.5, 5), glitch);
      // Con la pestaña oculta o el hero tapado no hace falta.
      if (window.scrollY >= window.innerHeight - 2) return;
      burst?.progress(1).kill();
      const [red, cyan] = q('.gp-ghost');
      const slices = q('.gp-slice');
      const frames = gsap.utils.random(3, 6, 1);
      window.dispatchEvent(new CustomEvent('hero-glitch', { detail: frames * FRAME * 1000 }));
      burst = gsap.timeline();
      for (let i = 0; i < frames; i++) {
        const at = i * FRAME;
        const shift = gsap.utils.random(10, 30);
        burst.set(red, { xPercent: 0, x: -shift, y: gsap.utils.random(-6, 6) }, at);
        burst.set(cyan, { x: shift, y: gsap.utils.random(-6, 6) }, at);
        burst.set(q('.gp-base'), { x: gsap.utils.random(-5, 5), skewX: gsap.utils.random(-2.5, 2.5) }, at);
        slices.forEach((slice) => {
          const top = gsap.utils.random(5, 85);
          const height = gsap.utils.random(3, 10);
          burst.set(slice, {
            autoAlpha: 1,
            x: gsap.utils.random(-55, 55),
            clipPath: `inset(${top}% 0% ${Math.max(0, 100 - top - height)}% 0%)`,
          }, at);
        });
      }
      const end = frames * FRAME;
      burst.set(red, { x: -4, y: 0 }, end);
      burst.set(cyan, { x: 4, y: 0 }, end);
      burst.set(q('.gp-base'), { x: 0, skewX: 0 }, end);
      burst.set(slices, { autoAlpha: 0 }, end);
    };

    loadGsap().then((lib) => {
      if (cancelled) return;
      gsap = lib.gsap;
      next = gsap.delayedCall(1.2, glitch);
    });
    // Pasar el mouse sobre el retrato (o tocarlo) dispara una ráfaga; mientras sigue encima, se repite.
    const hit = root.querySelector('.gp-hit');
    let again = null;
    let lastHover = 0;
    const onEnter = () => {
      if (!gsap) return;
      clearInterval(again);
      again = setInterval(glitch, 1200);
      if (performance.now() - lastHover < 600) return; // sin parpadeo al entrar y salir seguido
      lastHover = performance.now();
      glitch();
    };
    const onLeave = () => clearInterval(again);
    hit.addEventListener('pointerenter', onEnter);
    hit.addEventListener('pointerleave', onLeave);
    hit.addEventListener('pointercancel', onLeave);
    return () => {
      cancelled = true;
      next?.kill();
      burst?.kill();
      clearInterval(again);
      hit.removeEventListener('pointerenter', onEnter);
      hit.removeEventListener('pointerleave', onLeave);
      hit.removeEventListener('pointercancel', onLeave);
    };
  }, []);

  const layer = (className) => <img className={className} src={portrait} alt="" fetchPriority="high" />;
  return (
    <div ref={ref} className="hero-portrait" aria-hidden="true">
      {/* Siluetas de color para el desfase */}
      <svg width="0" height="0" focusable="false">
        <filter id="gp-red" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.1  0 0 0 0 0.25  0 0 0 1 0" /></filter>
        <filter id="gp-cyan" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.9  0 0 0 0 1  0 0 0 1 0" /></filter>
      </svg>
      {layer('gp-ghost gp-red')}
      {layer('gp-ghost gp-cyan')}
      {layer('gp-base')}
      {layer('gp-slice')}
      {layer('gp-slice')}
      {layer('gp-slice')}
      {/* Zona de hover con la forma de la silueta */}
      <div className="gp-hit" />
    </div>
  );
}
