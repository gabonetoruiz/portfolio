// Portada estilo cómic: fondo ilustrado animado, el nombre en cinta y el retrato con glitch delante.
import ComicBackground from './ComicBackground.jsx';
import GlitchPortrait from './GlitchPortrait.jsx';
import Marquee from './Marquee.jsx';
import ScrollDown from './ScrollDown.jsx';
import letters from '../assets/hero/name-letters.svg';
import star from '../assets/hero/name-star.svg';
import { site } from '../data/site.js';
import './Hero.css';

const Name = ({ src, className }) => (
  <Marquee className={`hero-name ${className}`} duration={9} gap={10} repeat={1} hidden>
    <img src={src} alt="" width="3080" height="360" />
  </Marquee>
);

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="sr-only">Gabriel Ruiz, {site.headerTagline}</h1>
      <ComicBackground>
        {/* Tres cintas sincronizadas: base blanca tenue (para que siempre se lea), letras en overlay
            (toman el color del fondo) y el * aparte, sin mezclar */}
        <Name src={letters} className="hero-name-base" />
        <Name src={letters} className="hero-name-letters" />
        <Name src={star} className="hero-name-star" />
        <GlitchPortrait />
        <ScrollDown />
      </ComicBackground>
    </section>
  );
}
