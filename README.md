# Gabriel Ruiz — Portfolio

Portfolio en React + Vite, con animaciones en GSAP y scroll suave con Lenis. Parte de un clon de https://gabrielruiz.framer.website/ (capturado el 2026-12-11).

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Proyectos (textos, imágenes, orden) | `src/data/projects.json` |
| Bio de la home, testimonios, contacto, menú, footer | `src/data/site.js` |
| Página About | `src/pages/About.jsx` |
| Colores, tipografía, layout | `src/styles.css` |
| Imágenes y video | `public/` |

Cada proyecto abre a pantalla completa. Para usar una imagen o video propios, súbelo a `public/images/projects/<slug>/` (ideal: horizontal, mínimo 2400 px de ancho; video `.mp4` sin sonido) y añade `"hero": "/images/projects/<slug>/hero.webp"` en `projects.json`. Sin `hero`, se muestra el logo (`cover`) sobre el fondo crema.

## Imágenes y video

`public/` contiene versiones optimizadas (WebP y MP4). Los originales de Framer están en `originals/`
(no se publican). Al agregar imágenes nuevas, usar WebP con un ancho máximo de ~900 px en galerías,
1200 px en portadas y secciones, y 2400 px a pantalla completa.

## Publicación

- Se publica en GitHub Pages con cada push a `main` (`.github/workflows/deploy.yml`). Dominio: `gabrielruiz.us` (`public/CNAME` y `url` en `src/data/site.js`).
- Formulario de contacto: usa Web3Forms con la access key en `formKey` (`src/data/site.js`). El dominio debe estar autorizado en el panel de Web3Forms.

## SEO

Los títulos y descripciones están en `src/data/seo.js`. Las imágenes para compartir (1200×630) están en
`public/og/`; un proyecto nuevo necesita `public/og/<slug>.jpg`.

No se incluyó la página `/old-home`.
