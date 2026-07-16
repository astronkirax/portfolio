import { tabs } from '../data/content.js';
import NavIcon from './NavIcon.jsx';
import Topbar from './Topbar.jsx';

export default function Nav({ active, onNavigate }) {
  return (
    <header className="header">
      <Topbar onNavigate={onNavigate} />

      <nav className="cardnav" aria-label="Sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`navcard${active === t.id ? ' active' : ''}`}
            onClick={() => onNavigate(t.id)}
            aria-current={active === t.id ? 'page' : undefined}
          >
            <span className="navcard-icon">
              <NavIcon id={t.id} />
            </span>
            <span className="navcard-label">{t.label}</span>
          </button>
        ))}
      </nav>

      <div className="header-divider" />
    </header>
  );
}
