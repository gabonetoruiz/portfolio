// Transición al abrir un proyecto: la portada crece desde su tarjeta hasta llenar
// la pantalla y luego sube como un telón, dejando ver la página del proyecto.
//
// Solo se animan `transform` y `opacity`, que corren en la GPU: así no hay tirones
// aunque la página nueva se esté renderizando debajo.
// Vive fuera de React porque la tarjeta se desmonta al cambiar de ruta.

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
const EXPAND_MS = 620;
const LIFT_MS = 700;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let running = false;

const place = (el, left, top, size) =>
  Object.assign(el.style, { left: `${left}px`, top: `${top}px`, width: `${size}px`, height: `${size}px` });

const nextPaint = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

export async function openCover(image, navigate) {
  if (running) return;
  running = true;

  const from = image.getBoundingClientRect();
  const { innerWidth: vw, innerHeight: vh } = window;
  const fromX = from.left + from.width / 2;
  const fromY = from.top + from.height / 2;

  // Fondo crema: un cuadrado que crece sin deformarse hasta tapar toda la pantalla.
  const cover = Math.max(vw, vh) * 1.2;
  const surface = document.createElement('div');
  surface.className = 'cover-surface';
  place(surface, (vw - cover) / 2, (vh - cover) / 2, cover);
  surface.style.borderRadius = `${(16 * cover) / from.width}px`;

  // Logo: viaja desde la tarjeta hasta el centro.
  const size = Math.max(from.width, Math.min(vw, vh) * 0.7);
  const art = new Image();
  art.src = image.currentSrc || image.src;
  art.className = 'cover-art';
  place(art, (vw - size) / 2, (vh - size) / 2, size);

  const curtain = document.createElement('div');
  curtain.className = 'cover-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.append(surface, art);

  // Si el usuario usa atrás/adelante a mitad de la transición, se cancela.
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
    curtain.remove();
  };
  window.addEventListener('popstate', cancel, { once: true });

  const offset = `translate(${fromX - vw / 2}px, ${fromY - vh / 2}px)`;

  try {
    // Decodificar antes de insertar evita un parpadeo en el primer cuadro.
    await art.decode().catch(() => {});
    if (cancelled) return;
    document.body.append(curtain);

    const expand = { duration: EXPAND_MS, easing: EASE, fill: 'both' };
    art.animate([{ transform: `${offset} scale(${from.width / size})` }, { transform: 'none' }], expand);
    await surface.animate([{ transform: `${offset} scale(${from.width / cover})` }, { transform: 'none' }], expand)
      .finished;
    if (cancelled) return;

    navigate();
    await nextPaint();

    // El logo sube un poco más lento que el telón, lo que da profundidad.
    const lift = { duration: LIFT_MS, easing: EASE, fill: 'both' };
    art.animate([{ transform: 'none' }, { transform: `translateY(${vh * 0.45}px)` }], lift);
    await curtain.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], lift).finished;
  } catch {
    // Animación interrumpida: al menos completar la navegación.
    if (!cancelled) navigate();
  } finally {
    window.removeEventListener('popstate', cancel);
    curtain.remove();
    running = false;
  }
}
