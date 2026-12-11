# Gabriel Ruiz — Portfolio

Clon en React + Vite de https://gabrielruiz.framer.website/ (capturado el 2026-12-11).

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

## Imágenes y video

`public/` contiene versiones optimizadas (WebP y MP4). Los originales de Framer están en `originals/`
(no se publican). Al agregar imágenes nuevas, usar WebP con un ancho máximo de ~900 px en galerías,
1200 px en portadas y secciones, y 2400 px a pantalla completa.

## Pendiente antes de publicar

- Formulario de contacto: usa Web3Forms. Pega tu access key en `formKey` (`src/data/site.js`). Sin ella, abre un borrador de correo.
- El botón "X" del footer no tiene URL (tampoco la tenía en Framer).
- Al publicar, escribir el dominio en `url` (`src/data/site.js`) y cambiar `localhost` por ese dominio en Web3Forms.

## SEO

Los títulos y descripciones están en `src/data/seo.js`. Las imágenes para compartir (1200×630) están en
`public/og/`; un proyecto nuevo necesita `public/og/<slug>.jpg`.

No se incluyó la página `/old-home`.
