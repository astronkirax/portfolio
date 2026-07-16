import { services } from '../data/content.js';

export default function Services() {
  return (
    <section>
      <div className="section-eyebrow">◬ Services</div>
      <h2 className="section-heading">What I can build for you</h2>
      <p className="section-lead">
        End-to-end AI product work — from agent architecture to production deployment.
      </p>

      <div className="grid-2">
        {services.map((s) => (
          <div className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className="card-deliverables">Deliverables: {s.deliverables}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
