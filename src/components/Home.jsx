import { useEffect, useState } from 'react';
import { profile, roles, stats, currentRole } from '../data/content.js';
import { Mail, LinkedIn, Github, External } from './Icons.jsx';

function useTypewriter(words, { type = 55, del = 30, hold = 1600, gap = 400 } = {}) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState('typing');

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (phase === 'typing') {
      if (text.length < word.length) {
        t = setTimeout(() => setText(word.slice(0, text.length + 1)), type);
      } else {
        t = setTimeout(() => setPhase('deleting'), hold);
      }
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        t = setTimeout(() => setText(word.slice(0, text.length - 1)), del);
      } else {
        t = setTimeout(() => {
          setI((v) => v + 1);
          setPhase('typing');
        }, gap);
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, i, words, type, del, hold, gap]);

  return text;
}

export default function Home({ onNavigate }) {
  const typed = useTypewriter(roles);

  return (
    <section className="hero">
      <span className="hero-badge">
        <span className="pulse" aria-hidden="true" />
        {profile.badge}
      </span>

      <h1>
        Sai Karthik <span className="accent">Karra</span>
      </h1>

      <div className="hero-role">
        <span className="hero-role-text">{typed}</span>
        <span className="type-caret" aria-hidden="true" />
      </div>

      <p className="hero-tagline">{profile.tagline}</p>

      <div className="hero-links">
        <a className="hero-link primary" href={`mailto:${profile.email}`}>
          <Mail width={15} height={15} /> Email me
        </a>
        <a className="hero-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <LinkedIn width={15} height={15} /> LinkedIn
        </a>
        <a className="hero-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          <Github width={15} height={15} /> GitHub
        </a>
        <button className="hero-link" onClick={() => onNavigate('projects')}>
          View projects →
        </button>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="now-card">
        <span className="now-tag">
          <span className="pulse" style={{ width: 7, height: 7 }} aria-hidden="true" /> Currently
        </span>
        <h3>{currentRole.role}</h3>
        <div className="meta">
          <a
            className="company-link"
            href={currentRole.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {currentRole.company} <External width={12} height={12} style={{ verticalAlign: '-1px' }} />
          </a>{' '}
          · {currentRole.period}
        </div>
        <p>{currentRole.summary}</p>
      </div>
    </section>
  );
}
