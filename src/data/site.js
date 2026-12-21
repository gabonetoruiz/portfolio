// Textos y enlaces generales del sitio. Los proyectos viven en projects.json.

export const site = {
  // Dominio público, por ejemplo 'https://gabrielruiz.us'. Vacío: se toma del hosting.
  url: 'https://gabrielruiz.us',
  tagline: 'Freelance Senior UI/UX Designer & Framer Developer',
  headerTagline: 'Senior UI/UX designer for product teams',
  email: 'info@gabrielruiz.us',
  phone: '+1 770 737 1433',
  location: 'Managua, Nicaragua',
  timeZone: 'America/Managua',
  copyright: `© ${new Date().getFullYear()} Gabriel Ruiz. All rights reserved.`,
  // Access key de https://web3forms.com (es pública, puede ir en el código).
  // Mientras esté vacía, el formulario abre un borrador en la app de correo.
  formKey: 'd1e20c6f-9951-4b0f-bc68-583c5bc8a798',
};

export const nav = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const footerLinks = [
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/ernestruiz2?mp_source=share' },
];

export const homeAbout = {
  lead: 'I’m a freelance Senior UI/UX Designer who joins product teams to turn complex problems into clear, shippable interfaces.',
  paragraphs: [
    'I work alongside your product managers and engineers to map user flows, design the interface and build the design system behind it.',
    'I’ve spent over a decade designing digital products, including work for Emirates, AC Milan and Kraken. I’m based in Nicaragua and work with teams worldwide.',
  ],
  kicker: 'Available for freelance work in AI, SaaS and Web3.',
  cta: 'Start a project',
  role: 'Senior UI/UX Designer & Framer Developer',
  company: 'Previously at Glassdoor',
};

// Frase que abre la página Work (borrador: cámbiala aquí).
export const workIntro = 'I design product interfaces and brand identities for teams building in AI, SaaS and Web3.';

export const clients = [
  [191, 45], [175, 28], [154, 20], [93, 51], [91, 40],
  [93, 41], [163, 40], [61, 61], [89, 61], [127, 51],
].map(([width, height], i) => ({
  name: ['AC Milan', 'Kraken', 'Tesla', 'New Balance', 'beIN Media Group', 'Qatar Sports Investments', 'National Bank of Abu Dhabi', 'Paris Saint-Germain', 'Emirates', 'HopHop Brand Studio'][i],
  src: `/images/clients/client-${String(i + 1).padStart(2, '0')}.webp`,
  width,
  height,
}));

export const quote = {
  text: 'Simplicity is not the goal. It is the by-product of a good idea and modest expectations.',
  author: 'Paul Rand',
};

export const testimonials = [
  {
    text: 'Gabriel brings a rare balance of strategic thinking and hands-on execution. He’s able to take ambiguous product problems and turn them into clear, scalable design solutions that the entire team can rally around.',
    name: 'Robin Johnson',
    role: 'Product Manager',
    company: 'Data Robot',
  },
  {
    text: 'What stood out most about working with Gabriel was his attention to detail and his systems mindset. He doesn’t just design screens — he builds foundations that scale and make future work easier for everyone.',
    name: 'Maryam Al-Marzooqi',
    role: 'Design Lead',
    company: 'QNB Group',
  },
  {
    text: 'Gabriel is an excellent collaborator. He communicates clearly with product, engineering, and marketing, and consistently brings thoughtful perspectives that improve both the user experience and the final product.',
    name: 'Shirin Mozaffari',
    role: 'Sr. Project Manager',
    company: 'Glassdoor',
  },
  {
    text: 'You can trust Gabriel with complex work. He takes ownership, asks the right questions, and follows through. Having him on the team raised the overall quality bar for design.',
    name: 'Jonathan Rostran',
    role: 'Head of Software Engineering',
    company: 'Yellowdig',
  },
  {
    text: 'Beyond his design skills, Gabriel is thoughtful, dependable, and easy to work with. He brings a calm, professional presence that’s invaluable in fast-moving product teams.',
    name: 'Sergio Bazoberry',
    role: 'Co-founder, Head of Operations',
    company: 'World Data Inc.',
  },
].map((t, i) => ({ ...t, avatar: `/images/testimonials/avatar-${i + 1}.webp` }));
