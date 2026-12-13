// El fondo ilustrado (imagen fija) animado con un shader, al estilo "Spider-Verse":
// el movimiento va a 12 cuadros por segundo ("on twos"), los garabatos ondulan, pasa un destello
// por el tubo, laten puntos de trama y, con el evento "hero-glitch", se corta en franjas.
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../motion/openCover.js';
import image from '../assets/hero/background.webp';

const VERT = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform vec2 uMouse;   // -1..1
uniform float uTime;   // ya cuantizado a 12 fps
uniform float uGlitch; // 0..1

float hash(float n) { return fract(sin(n) * 43758.5453); }

// Ondula los píxeles cercanos a un garabato (segmento a-b, en píxeles del arte 2576x1438).
vec2 wiggle(vec2 px, vec2 a, vec2 b, float phase) {
  vec2 ab = b - a;
  float len = length(ab);
  vec2 dir = ab / len;
  float along = clamp(dot(px - a, dir), 0.0, len);
  float d = length(px - a - dir * along);
  float mask = smoothstep(95.0, 30.0, d);
  float wave = sin(along * 0.055 - uTime * 9.0 + phase);
  return vec2(-dir.y, dir.x) * wave * 15.0 * mask;
}

void main() {
  vec2 screen = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  // "cover": llena la pantalla sin deformar, con un pequeño margen para el paralaje
  float s = max(uRes.x / uImg.x, uRes.y / uImg.y) * 1.035;
  vec2 uv = (screen - uRes * 0.5) / (uImg * s) + 0.5;
  uv += uMouse * vec2(0.008, 0.01);

  vec2 size = vec2(2576.0, 1438.0);
  vec2 px = uv * size;
  vec2 o = vec2(0.0);
  o += wiggle(px, vec2(60.0, 0.0), vec2(590.0, 175.0), 0.0);
  o += wiggle(px, vec2(0.0, 535.0), vec2(580.0, 472.0), 1.7);
  o += wiggle(px, vec2(130.0, 1430.0), vec2(690.0, 1108.0), 3.1);
  o += wiggle(px, vec2(1945.0, 200.0), vec2(2500.0, 35.0), 4.2);
  o += wiggle(px, vec2(2015.0, 505.0), vec2(2576.0, 562.0), 5.3);
  o += wiggle(px, vec2(1940.0, 1095.0), vec2(2340.0, 1438.0), 2.4);
  uv += o / size;

  // Glitch: franjas horizontales que saltan y separación de color
  float band = floor(screen.y / (uRes.y / 18.0));
  float seed = band + floor(uTime * 12.0) * 31.0;
  float jump = step(0.72, hash(seed)) * (hash(seed + 7.0) - 0.5) * 0.09 * uGlitch;
  uv.x += jump;
  float split = 0.0012 + 0.012 * uGlitch;
  vec3 col = vec3(
    texture2D(uTex, uv + vec2(split, 0.0)).r,
    texture2D(uTex, uv).g,
    texture2D(uTex, uv - vec2(split, 0.0)).b
  );

  // Destello que recorre el tubo
  float tube = smoothstep(915.0, 940.0, px.y) * smoothstep(1010.0, 975.0, px.y);
  float x = fract(uv.x * 0.8 - uTime * 0.28) - 0.5;
  col += vec3(1.0, 0.75, 0.7) * exp(-x * x * 220.0) * tube * 0.7;

  // Trama de puntos (Ben-Day) que late desde el centro
  vec2 q = screen - uRes * 0.5;
  vec2 cell = mod(mat2(0.707, -0.707, 0.707, 0.707) * screen, 9.0) - 4.5;
  float ring = sin(length(q) / uRes.y * 11.0 - uTime * 3.2);
  float dotMask = smoothstep(2.6, 1.4, length(cell)) * smoothstep(0.55, 1.0, ring);
  col += dotMask * vec3(0.16, 0.05, 0.2);

  gl_FragColor = vec4(col, 1.0);
}`;

export default function ComicBackground({ children }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return undefined; // sin WebGL queda la imagen fija del contenedor
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['Tex', 'Res', 'Img', 'Mouse', 'Time', 'Glitch'].map((n) => [n, gl.getUniformLocation(program, `u${n}`)]));

    const reduced = prefersReducedMotion();
    const mouse = { x: 0, y: 0 };
    let glitchUntil = 0;
    let ready = false;
    let raf = 0;
    let lastFrame = -1;
    let dirty = true;

    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      if (!ready || window.scrollY >= window.innerHeight - 2) return; // tapado: no dibuja
      const frame = reduced ? 0 : Math.floor((now / 1000) * 12);
      if (frame === lastFrame && !dirty) return;
      lastFrame = frame;
      dirty = false;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(u.Res, w, h);
      gl.uniform2f(u.Mouse, mouse.x, mouse.y);
      gl.uniform1f(u.Time, frame / 12);
      gl.uniform1f(u.Glitch, now < glitchUntil ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const img = new Image();
    img.onload = () => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.uniform2f(u.Img, img.width, img.height);
      ready = true;
      dirty = true;
      canvas.classList.add('is-ready');
    };
    img.src = image;
    raf = requestAnimationFrame(draw);

    const onMove = (e) => {
      if (reduced) return;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onGlitch = (e) => {
      glitchUntil = performance.now() + e.detail;
    };
    root.addEventListener('pointermove', onMove);
    window.addEventListener('hero-glitch', onGlitch);
    return () => {
      cancelAnimationFrame(raf);
      img.onload = null;
      root.removeEventListener('pointermove', onMove);
      window.removeEventListener('hero-glitch', onGlitch);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  // Sin z-index en el contenedor: así mix-blend-mode del nombre llega al lienzo.
  return (
    <div ref={rootRef} className="hero-stage" style={{ backgroundImage: `url(${image})` }}>
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      {children}
    </div>
  );
}
