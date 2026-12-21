import projects from '../data/projects.json';
import { workIntro } from '../data/site.js';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Work() {
  return (
    <section className="page container work">
      <h1 className="work-intro">{workIntro}</h1>
      <div className="work-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} eager={i < 3} detailed />
        ))}
      </div>
    </section>
  );
}
