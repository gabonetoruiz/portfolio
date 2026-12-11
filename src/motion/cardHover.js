import { getGsap, loadGsap, motionAllowed } from './lib.js';

const TILT = 7; // grados máximos
const ease = 'power3.out';

// Efecto de las tarjetas: la imagen se inclina hacia el mouse y vuelve suave al salir.
// La inclinación es solo con mouse; teclado y táctil usan un gesto más simple.
export function cardHover(card) {
  if (!motionAllowed()) return () => {};
  const img = card.querySelector('img');
  let g = null;
  let rotX = null;
  let rotY = null;
  let inside = false;

  // GSAP se descarga cuando el navegador está libre.
  (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(() => loadGsap());
  const ready = () => {
    g ||= getGsap()?.gsap;
    if (g && !rotX) {
      rotX = g.quickTo(img, 'rotationX', { duration: 0.6, ease });
      rotY = g.quickTo(img, 'rotationY', { duration: 0.6, ease });
    }
    if (!g) loadGsap();
    return !!g;
  };
  const scale = (value, duration = 0.5) => g.to(img, { scale: value, duration, ease, overwrite: 'auto' });

  const move = (e) => {
    if (e.pointerType !== 'mouse' || !ready()) return;
    const r = img.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    inside = true;
    rotX(-y * TILT * 2);
    rotY(x * TILT * 2);
    scale(0.97);
  };
  const leave = () => {
    inside = false;
    if (!ready()) return;
    rotX(0);
    rotY(0);
    scale(1);
  };
  const down = () => ready() && scale(0.95, 0.12);
  const up = () => ready() && inside && scale(0.97);
  const focus = (e) => e.target.matches(':focus-visible') && ready() && scale(0.97);

  const events = [['pointermove', move], ['pointerleave', leave], ['pointerdown', down], ['pointerup', up], ['focus', focus], ['blur', leave]];
  for (const [t, f] of events) card.addEventListener(t, f);
  return () => {
    for (const [t, f] of events) card.removeEventListener(t, f);
    g?.killTweensOf(img);
    g?.set(img, { clearProps: 'transform' });
  };
}

// Antes de abrir el telón, la imagen vuelve a su sitio para medir bien su posición.
export function resetCard(card) {
  const img = card.querySelector('img');
  const g = getGsap()?.gsap;
  g?.killTweensOf(img);
  g?.set(img, { clearProps: 'transform' });
  img.style.transform = '';
}
