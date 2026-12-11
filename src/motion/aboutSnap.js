import { loadGsap, motionAllowed } from './lib.js';

// El panel About ocupa la pantalla entera. Desde el hero, el primer gesto de scroll hacia abajo
// (corto o largo, rueda, trackpad, táctil o teclado) lo sube de inmediato hasta cubrir la pantalla.
// Estando justo en su borde superior, un gesto hacia arriba vuelve al hero.
export function aboutSnap(section) {
  if (!motionAllowed()) return () => {};
  let g = null;
  let busy = false;
  let touchY = null;
  let lastDelta = 0; // último empuje de rueda visto (para reconocer la inercia que se apaga)
  let lastTime = 0;
  let settleUntil = 0; // tras llegar, se absorbe la inercia del trackpad hasta este instante
  let tween = null;
  loadGsap().then(({ gsap }) => { g = gsap; });

  const aboutTop = () => Math.round(section.getBoundingClientRect().top + window.scrollY);
  const goTo = (target) => {
    if (!g || busy) return;
    busy = true;
    const pos = { y: window.scrollY };
    tween = g.to(pos, {
      y: target,
      duration: 0.9,
      ease: 'power3.inOut',
      onUpdate: () => window.scrollTo({ top: pos.y, behavior: 'instant' }),
      onComplete: () => { busy = false; settleUntil = performance.now() + 1500; },
    });
  };
  // Dirección del gesto: +1 baja, -1 sube. Devuelve true si el gesto fue absorbido.
  const intent = (dir) => {
    const top = aboutTop();
    const y = window.scrollY;
    if (dir > 0 && y < top - 2) { goTo(top); return true; }
    if (dir < 0 && y <= top + 2 && y > 0) { goTo(0); return true; }
    return false;
  };

  const onWheel = (e) => {
    if (e.ctrlKey || !e.deltaY) return; // pellizco para hacer zoom
    const delta = Math.abs(e.deltaY);
    const now = performance.now();
    const streaming = now - lastTime < 80; // la inercia llega cada ~16 ms; los clics de rueda, con pausas
    lastTime = now;
    if (busy) { lastDelta = delta; e.preventDefault(); return; }
    // La inercia del trackpad sigue llegando un rato: mientras se apaga (cada empuje <= al anterior)
    // se absorbe. Un gesto nuevo empieza con un empuje mayor y pasa.
    if (now < settleUntil) {
      if (streaming && delta <= lastDelta) { lastDelta = delta; e.preventDefault(); return; }
      settleUntil = 0;
    }
    lastDelta = delta;
    if (intent(Math.sign(e.deltaY))) e.preventDefault();
  };
  const onTouchStart = (e) => { touchY = e.touches[0].clientY; };
  const onTouchMove = (e) => {
    if (busy) { e.preventDefault(); return; }
    if (touchY == null) return;
    const dy = touchY - e.touches[0].clientY;
    if (Math.abs(dy) < 8) return;
    if (intent(Math.sign(dy))) { e.preventDefault(); touchY = null; }
  };
  const onKey = (e) => {
    if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (busy && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '].includes(e.key)) { e.preventDefault(); return; }
    const down = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey);
    const up = e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey);
    if ((down || up) && intent(down ? 1 : -1)) e.preventDefault();
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('keydown', onKey);
  return () => {
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('keydown', onKey);
    tween?.kill();
  };
}
