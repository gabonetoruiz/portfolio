import { loadGsap, motionAllowed } from './lib.js';

// Una "píldora" que se desliza entre los links del header al pasar el mouse o enfocar con teclado.
export function navPill(nav) {
  if (!motionAllowed()) return () => {};
  const pill = document.createElement('span');
  pill.className = 'nav-pill';
  pill.setAttribute('aria-hidden', 'true');
  nav.prepend(pill);

  let g = null;
  let placed = false;
  loadGsap().then(({ gsap }) => { g = gsap; });

  const show = (link) => {
    if (!g) return;
    const n = nav.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    const box = { x: l.left - n.left - 12, y: l.top - n.top - 8, width: l.width + 24, height: l.height + 16 };
    // La primera vez aparece en su sitio; después se desliza desde el link anterior.
    if (!placed) {
      g.set(pill, box);
      placed = true;
    } else g.to(pill, { ...box, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
    g.to(pill, { opacity: 1, duration: 0.15, overwrite: 'auto' });
  };
  const hide = () => {
    placed = false;
    g?.to(pill, { opacity: 0, duration: 0.2, overwrite: 'auto' });
  };

  const handlers = [...nav.querySelectorAll('a')].map((a) => {
    const on = () => show(a);
    const off = (e) => { if (!nav.contains(e.relatedTarget)) hide(); };
    const focus = () => a.matches(':focus-visible') && show(a);
    a.addEventListener('pointerenter', on);
    a.addEventListener('pointerleave', off);
    a.addEventListener('focus', focus);
    a.addEventListener('blur', off);
    return [a, on, off, focus];
  });
  return () => {
    for (const [a, on, off, focus] of handlers) {
      a.removeEventListener('pointerenter', on);
      a.removeEventListener('pointerleave', off);
      a.removeEventListener('focus', focus);
      a.removeEventListener('blur', off);
    }
    g?.killTweensOf(pill);
    pill.remove();
  };
}
