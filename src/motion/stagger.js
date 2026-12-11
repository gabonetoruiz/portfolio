import { loadGsap, motionAllowed } from './lib.js';

// Cada elemento de la lista entra cuando él mismo llega a la pantalla, no todos juntos.
export function staggerIn(list) {
  if (!motionAllowed()) return () => {};
  const triggers = [];
  let dead = false;
  let gsapRef = null;
  loadGsap().then(({ gsap, ScrollTrigger }) => {
    if (dead) return;
    gsapRef = gsap;
    for (const item of list.children) {
      gsap.set(item, { opacity: 0, y: 48 });
      triggers.push(ScrollTrigger.create({
        trigger: item,
        start: 'top 92%',
        once: true,
        onEnter: () => gsap.to(item, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }),
      }));
    }
    ScrollTrigger.refresh();
  });
  return () => {
    dead = true;
    triggers.forEach((t) => t.kill());
    if (gsapRef) for (const item of list.children) { gsapRef.killTweensOf(item); gsapRef.set(item, { clearProps: 'opacity,transform' }); }
  };
}
