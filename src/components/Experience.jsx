import { experience } from '../data/content.js';
import { External } from './Icons.jsx';

export default function Experience() {
  return (
    <section>
      <div className="section-eyebrow">◈ Experience</div>
      <h2 className="section-heading">Where I've worked</h2>

      {experience.map((e) => (
        <div className="exp" key={e.company}>
          <div className="exp-head">
            <h3>{e.role}</h3>
            <a className="company-pill" href={e.companyUrl} target="_blank" rel="noopener noreferrer">
              {e.company} <External width={12} height={12} />
            </a>
          </div>
          <div className="exp-meta">
            {e.period} · {e.location}
          </div>
          <ul>
            {e.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
