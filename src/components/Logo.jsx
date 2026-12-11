export default function Logo({ className = '' }) {
  // El logo se pinta con currentColor usando el SVG como máscara.
  return <span className={`logo ${className}`} aria-hidden="true" />;
}
