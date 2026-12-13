import { scrollToY } from '../motion/smooth.js';

export default function ScrollDown() {
  return (
    <a
      className="scroll-down"
      href="#about"
      onClick={(e) => {
        e.preventDefault();
        scrollToY(window.innerHeight);
        document.getElementById('about').focus({ preventScroll: true });
      }}
    >
      {/* Recuadro y flecha en un mismo SVG, con el grosor del trazo de la tipografía */}
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <rect x="1.05" y="1.05" width="19.9" height="19.9" rx="4" />
        <path d="M11 5.5v10.5M6.5 11.5 11 16l4.5-4.5" />
      </svg>
      Scroll Down
    </a>
  );
}
