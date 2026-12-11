import { Link } from 'react-router-dom';

export const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M4 14 14 4M6 4h8v8" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default function ArrowButton({ label, to, href }) {
  const content = <><span>{label}</span><Arrow /></>;
  if (to) return <Link className="arrow-button" to={to}>{content}</Link>;
  if (href) return <a className="arrow-button" href={href} target="_blank" rel="noreferrer">{content}</a>;
  return <span className="arrow-button">{content}</span>;
}
