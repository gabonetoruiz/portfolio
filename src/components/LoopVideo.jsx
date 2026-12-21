import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../motion/openCover.js';

// Reemplaza a los GIF: solo descarga y reproduce cuando está en pantalla.
export default function LoopVideo({ src, label, ratio }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    // Con "reducir movimiento" el usuario decide cuándo reproducir.
    if (prefersReducedMotion()) {
      video.controls = true;
      video.preload = 'metadata';
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: '200px' },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return <video ref={ref} src={src} aria-label={label} style={ratio ? { aspectRatio: ratio } : undefined} muted loop playsInline preload="none" />;
}
