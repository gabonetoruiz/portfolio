import { loadGsap, motionAllowed } from './lib.js';

// Scroll suave con Lenis, sincronizado con GSAP (ScrollTrigger) para que el recorrido fijo
// de proyectos y el resto de efectos sigan el mismo scroll. Sin "reducir movimiento" no se activa.
let lenis = null;
let starting = null;

export const getLenis = () => lenis;

export function startSmooth() {
  if (!motionAllowed()) return null;
  starting ||= Promise.all([import('lenis'), import('lenis/dist/lenis.css'), loadGsap()]).then(([{ default: Lenis }, , { gsap, ScrollTrigger }]) => {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    return lenis;
  });
  return starting;
}

// Lleva la página a una posición: suave con Lenis, o nativo si no está activo.
export function scrollToY(y, { immediate = false, duration = 1.1 } = {}) {
  if (lenis) lenis.scrollTo(y, { immediate, duration, force: immediate });
  else window.scrollTo({ top: y, behavior: immediate ? 'instant' : 'smooth' });
}
