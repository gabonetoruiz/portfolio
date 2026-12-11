import { useEffect, useRef } from 'react';

// Cinta infinita: el contenido se duplica y se desplaza exactamente la mitad.
export default function Marquee({ children, duration = 30, gap = 20, repeat = 2, className = '', hidden = false }) {
  const ref = useRef(null);

  // No animar lo que no se ve.
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => el.classList.toggle('is-offscreen', !entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const group = (hidden) => (
    <div className="marquee-group" style={{ gap, paddingRight: gap }} aria-hidden={hidden || undefined}>
      {Array.from({ length: repeat }, (_, i) => (
        <div key={i} className="marquee-item" style={{ gap }}>{children}</div>
      ))}
    </div>
  );
  return (
    <div ref={ref} className={`marquee ${className}`} aria-hidden={hidden || undefined}>
      <div className="marquee-track" style={{ animationDuration: `${duration}s` }}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
