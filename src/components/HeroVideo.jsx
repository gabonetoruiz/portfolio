import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../motion/openCover.js';

// Versión ligera y vertical para móviles. Se pausa cuando el contenido ya la tapó.
export default function HeroVideo() {
  const ref = useRef(null);
  const [name] = useState(() =>
    window.matchMedia('(max-width: 809px) and (orientation: portrait)').matches ? 'hero-mobile' : 'hero',
  );

  useEffect(() => {
    const video = ref.current;
    // Con "reducir movimiento" se queda en la imagen fija.
    if (prefersReducedMotion()) {
      video.pause();
      return;
    }
    const sync = () => {
      const covered = window.scrollY > window.innerHeight;
      if (covered) video.pause();
      else if (video.paused) video.play().catch(() => {});
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, []);

  return (
    <video
      ref={ref}
      className="hero-video"
      src={`/video/${name}.mp4`}
      poster={`/video/${name}-poster.webp`}
      autoPlay={!prefersReducedMotion()}
      muted
      loop
      playsInline
    />
  );
}
