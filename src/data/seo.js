// Título, descripción e imagen de cada página: lo que se ve en Google y al compartir un link.
// Se usa en la app (App.jsx) y al compilar (vite.config.js).

const NAME = 'Gabriel Ruiz';

const pages = {
  '/': {
    title: `${NAME} — Freelance Senior UI/UX Designer`,
    description:
      'Freelance Senior UI/UX Designer and Framer Developer who joins product teams to turn complex problems into clear, shippable interfaces.',
  },
  '/work': {
    title: `Work — ${NAME}`,
    description: 'Selected UI/UX, product and branding projects, including Emirates, AC Milan and Kraken.',
  },
  '/about': {
    title: `About — ${NAME}`,
    description:
      'A senior designer for your product team: product UI/UX design, design systems, Framer websites and branding.',
  },
  '/contact': {
    title: `Contact — ${NAME}`,
    description: 'Tell me what your team needs, where you need design help and when you’d like to start.',
  },
};

const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// Corta en la última palabra completa.
const shorten = (text, max = 155) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max)).replace(/[,;:.]$/, '')}…`;

export function getMeta(path, projects) {
  const clean = path.replace(/\/+$/, '') || '/';
  if (pages[clean]) return { ...pages[clean], path: clean, image: '/og/default.jpg' };

  const project = projects.find((p) => `/work/${p.slug}` === clean);
  if (project) {
    const intro = project.intro.find((block) => block.type === 'p');
    return {
      path: clean,
      title: `${project.title} — ${NAME}`,
      description: shorten(plain(intro?.html ?? project.title)),
      image: `/og/${project.slug}.jpg`,
    };
  }

  return { path: clean, title: `Page not found — ${NAME}`, description: pages['/'].description, image: '/og/default.jpg', missing: true };
}

export const allPaths = (projects) => [...Object.keys(pages), ...projects.map((p) => `/work/${p.slug}`)];
