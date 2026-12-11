import projects from '../data/projects.json';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Work() {
  return (
    <section className="page work-grid">
      {projects.map((p, i) => (
        <ProjectCard key={p.slug} project={p} eager={i < 2} className={i === 0 ? 'is-featured' : i === 1 ? 'is-side' : ''} />
      ))}
    </section>
  );
}
