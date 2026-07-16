import { about } from '../data/content.js';

const EYEBROWS = ['Who I Am', 'My Stack', 'How I Work'];

export default function About() {
  return (
    <section>
      <div className="section-eyebrow">About</div>
      <h2 className="section-heading">{about.lead}</h2>

      {about.paragraphs.map((p, i) => (
        <div className="panel" key={i}>
          <div className="eyebrow">{EYEBROWS[i] || `More ${i + 1}`}</div>
          <p>{p}</p>
        </div>
      ))}

      <div className="panel">
        <div className="eyebrow">Languages</div>
        <div className="chips">
          {about.languages.map((l) => (
            <span className="chip" key={l.name}>
              <strong>{l.name}</strong> · {l.level}
            </span>
          ))}
        </div>
        <div className="eyebrow" style={{ marginTop: 22 }}>Interests</div>
        <div className="chips">
          {about.interests.map((i) => (
            <span className="chip" key={i}>{i}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
