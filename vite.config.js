import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { allPaths, getMeta } from './src/data/seo.js';
import { site } from './src/data/site.js';

// Dirección pública del sitio. Netlify y Vercel la informan solos al publicar;
// para fijar un dominio, escríbelo en `url` dentro de src/data/site.js.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (site.url || process.env.URL || (vercel ? `https://${vercel}` : '')).replace(/\/+$/, '');

const projects = JSON.parse(fs.readFileSync(new URL('./src/data/projects.json', import.meta.url)));

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head({ title, description, image, path: route, missing }) {
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Gabriel Ruiz" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${siteUrl}${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (siteUrl && !missing) {
    tags.push(`<link rel="canonical" href="${siteUrl}${route}" />`, `<meta property="og:url" content="${siteUrl}${route}" />`);
  }
  if (route === '/') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Gabriel Ruiz',
      jobTitle: site.tagline,
      email: `mailto:${site.email}`,
      ...(siteUrl && { url: siteUrl }),
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`);
  }
  return tags.join('\n    ');
}

// Genera un HTML por página, porque LinkedIn, WhatsApp y similares no ejecutan JavaScript.
function seo() {
  let outDir;
  const marker = /<!-- seo -->[\s\S]*<!-- \/seo -->/;
  const wrap = (route) => `<!-- seo -->\n    ${head(getMeta(route, projects))}\n    <!-- /seo -->`;

  return {
    name: 'seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: (html) => html.replace(marker, () => wrap('/')),
    closeBundle() {
      const index = path.join(outDir, 'index.html');
      if (!fs.existsSync(index)) return;
      const html = fs.readFileSync(index, 'utf8');
      const routes = allPaths(projects);

      for (const route of routes.filter((r) => r !== '/')) {
        const file = path.join(outDir, `${route.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        const page = html.replace(marker, () => wrap(route));
        fs.writeFileSync(file, page);
        // /work es a la vez página y carpeta: también necesita work/index.html.
        if (routes.some((r) => r.startsWith(`${route}/`))) {
          fs.mkdirSync(file.replace(/\.html$/, ''), { recursive: true });
          fs.writeFileSync(path.join(file.replace(/\.html$/, ''), 'index.html'), page);
        }
      }

      // GitHub Pages sirve 404.html en rutas desconocidas; la app muestra su página de error.
      fs.writeFileSync(path.join(outDir, '404.html'), html.replace(marker, () => wrap('/404')));

      const robots = ['User-agent: *', 'Allow: /'];
      if (siteUrl) {
        const urls = routes.map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`).join('\n');
        fs.writeFileSync(
          path.join(outDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        );
        robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
      }
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `${robots.join('\n')}\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
});
