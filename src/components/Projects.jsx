import { projects } from '../data/content.js';
import { External, Github } from './Icons.jsx';

export default function Projects() {
  return (
    <section>
      <div className="section-eyebrow">◧ Projects</div>
      <h2 className="section-heading">Things I've built</h2>

      {projects.map((p) => (
        <div className="project" key={p.title}>
          <div className="project-head">
            <h3>{p.title}</h3>
            {p.link && (
              <a className="project-link" href={p.link.url} target="_blank" rel="noopener noreferrer">
                {p.link.label === 'GitHub' ? <Github width={12} height={12} /> : <External width={12} height={12} />}
                {p.link.label}
              </a>
            )}
          </div>
          <p>{p.desc}</p>
          <div className="tech">
            {p.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="impact">Impact: {p.impact}</div>
        </div>
      ))}
    </section>
  );
}
