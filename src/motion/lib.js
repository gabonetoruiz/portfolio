import { prefersReducedMotion } from './openCover.js';

// GSAP (con ScrollTrigger) se descarga aparte, una sola vez, para no frenar la carga inicial.
let loading = null;
let loaded = null;
export const loadGsap = () => (loading ||= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
  gsap.registerPlugin(ScrollTrigger);
  loaded = { gsap, ScrollTrigger };
  return loaded;
}));
// Versión síncrona: devuelve GSAP si ya se descargó, o null.
export const getGsap = () => loaded;
export const motionAllowed = () => !prefersReducedMotion();
