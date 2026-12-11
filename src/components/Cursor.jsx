import { useEffect, useRef } from 'react';

// Cursor personalizado: punto + anillo que lo sigue con un poco de retraso.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const target = { x: -100, y: -100 };
    const pos = { ...target };
    let frame = 0;
    const follow = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.18;
    const move = (e) => {
      dot.current.classList.add('is-ready');
      ring.current.classList.add('is-ready');
      target.x = e.clientX;
      target.y = e.clientY;
      dot.current.style.transform = `translate(${target.x}px, ${target.y}px)`;
      ring.current.classList.toggle('is-active', !!e.target.closest('a, button'));
      frame ||= requestAnimationFrame(loop);
    };
    const loop = () => {
      pos.x += (target.x - pos.x) * follow;
      pos.y += (target.y - pos.y) * follow;
      ring.current.style.translate = `${pos.x}px ${pos.y}px`;
      // El loop se detiene cuando el anillo alcanza al puntero.
      const settled = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}
