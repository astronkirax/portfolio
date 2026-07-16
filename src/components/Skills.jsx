import { skills } from '../data/content.js';

const TOTAL_DOTS = 10;

function Meter({ dots, delay }) {
  return (
    <div className="meter" aria-label={`${dots} out of ${TOTAL_DOTS}`}>
      {Array.from({ length: TOTAL_DOTS }).map((_, i) => (
        <span
          key={i}
          className={`dot${i < dots ? ' on' : ''}`}
          style={{ '--i': i, '--row': delay }}
        />
      ))}
    </div>
  );
}

export default function Skills() {
  // running index so the fill stagger flows across the whole list
  let row = 0;
  return (
    <section>
      <div className="section-eyebrow">Skills</div>
      <h2 className="section-heading">Technical toolkit</h2>

      {skills.map((group) => (
        <div className="skill-block" key={group.group}>
          <div className="skill-block-title">{group.group}</div>
          <div className="skill-rows">
            {group.items.map((s) => {
              const r = row++;
              return (
                <div className="skill-row" key={s.name}>
                  <div className="skill-name">
                    <span className="skill-mono" aria-hidden="true">
                      {s.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase()}
                    </span>
                    {s.name}
                  </div>
                  <Meter dots={s.dots} delay={r} />
                  <span className="skill-years">{s.years}</span>
                  <span className={`level level-${s.level.toLowerCase()}`}>{s.level}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
