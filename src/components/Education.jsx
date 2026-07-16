import { education, certifications } from '../data/content.js';

export default function Education() {
  return (
    <section>
      <div className="section-eyebrow">◲ Education</div>
      <h2 className="section-heading">Education & certifications</h2>

      {education.map((e) => (
        <div className="edu" key={e.degree}>
          <div>
            <h3>{e.degree}</h3>
            <div className="school">{e.school}</div>
          </div>
          <div className="right">
            <div className="period">{e.period}</div>
            <div className="score">{e.score}</div>
          </div>
        </div>
      ))}

      <div className="subhead">Certifications</div>
      <div className="chips">
        {certifications.map((c) => (
          <span className="chip" key={c.name}>
            <strong>{c.name}</strong> · {c.issuer}
          </span>
        ))}
      </div>
    </section>
  );
}
