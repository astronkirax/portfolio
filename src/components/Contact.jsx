import { profile, impact } from '../data/content.js';
import { Mail, LinkedIn, Phone } from './Icons.jsx';

export default function Contact() {
  return (
    <section>
      <div className="section-eyebrow">Contact</div>
      <h2 className="section-heading">Impact & results</h2>
      <p className="section-lead">Real outcomes delivered across recent engagements.</p>

      <div style={{ marginBottom: 40 }}>
        {impact.map((it) => (
          <div className="impact-card" key={it.org}>
            <div className="impact-head">
              <h3>{it.org}</h3>
              <span className="impact-tag">{it.context}</span>
            </div>
            <p>{it.what}</p>
            <div className="impact-metrics">
              {it.metrics.map((m) => (
                <div className="impact-metric" key={m.label}>
                  <span className="impact-value">{m.value}</span>
                  <span className="impact-label">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="contact-card">
        <h2>Let's build something great together</h2>
        <p>Available for AI, agentic workflow, and cloud infrastructure projects and consulting.</p>
        <div className="contact-actions">
          <a className="hero-link primary" href={`mailto:${profile.email}`}>
            <Mail width={15} height={15} /> {profile.email}
          </a>
          <a className="hero-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedIn width={15} height={15} /> LinkedIn
          </a>
          <a className="hero-link" href={profile.phoneHref}>
            <Phone width={15} height={15} /> {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
