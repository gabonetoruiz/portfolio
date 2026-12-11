import ArrowButton from '../components/ArrowButton.jsx';

const services = [
  { name: 'Product UI/UX design', detail: 'User flows, wireframes and high-fidelity screens for web and mobile, worked through with your product managers and engineers.' },
  { name: 'Design systems', detail: 'Reusable components, styles and guidelines, so your team ships consistent screens without redesigning them each time.' },
  { name: 'Framer websites', detail: 'Marketing sites and landing pages, designed and built in Framer so your team can update them.' },
  { name: 'Branding & identity', detail: 'Logos, visual identity and usage guidelines for a new product or a refresh.' },
];

export default function About() {
  return (
    <div className="page container about">
      <h1 className="title about-title">
        Direct yet conceptual.<br />
        A senior designer for your product team.
      </h1>
      <img className="portrait" src="/images/about/portrait.webp" alt="Gabriel Ruiz" width="1200" height="808" />
      <section className="about-row">
        <h2 className="title">Who am I?</h2>
        <div className="prose">
          <p>
            I’m Gabriel Ruiz, an independent UI/UX designer with more than 10 years of experience in digital
            products. I love the complicated user experience problems that make your head spin. It’s like
            completing a puzzle with 10,000 pieces.
          </p>
          <p>
            I’ve had the privilege of solving interface challenges for some of the best brands in the world,
            alongside people who have inspired me along the way. I’d like to bring that experience to your team.
          </p>
        </div>
      </section>
      <section className="about-row">
        <h2 className="title">What I can take on</h2>
        <div>
          <ul className="services">
            {services.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p className="muted">{s.detail}</p>
              </li>
            ))}
          </ul>
          <ArrowButton label="Start a project" to="/contact" />
        </div>
      </section>
    </div>
  );
}
