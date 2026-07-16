import { profile } from '../data/content.js';
import { FileText } from './Icons.jsx';

const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`;

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

export default function Topbar({ onNavigate }) {
  return (
    <div className="topbar">
      <button className="brand" onClick={() => onNavigate('home')} aria-label="Home">
        MY&nbsp;PORTFOLIO<span className="dot">.</span>
      </button>
      <div className="topbar-right">
        <span className="topbar-date">{today}</span>
        <span className="topbar-sep">|</span>
        <a className="resume-btn" href={resumeUrl} target="_blank" rel="noopener noreferrer">
          <FileText width={14} height={14} /> Resume
        </a>
      </div>
    </div>
  );
}
