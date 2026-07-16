import { useEffect, useState } from 'react';
import { ArrowUp } from './Icons.jsx';

function ShareIcon(p) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <line x1="8.6" y1="10.5" x2="15.4" y2="6.5" /><line x1="8.6" y1="13.5" x2="15.4" y2="17.5" />
    </svg>
  );
}

export default function Floaters() {
  const [showTop, setShowTop] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const share = async () => {
    const url = window.location.href;
    const data = { title: 'Sai Karthik Karra', text: 'AI & Agentic Workflow Specialist', url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      setToast('Link copied ✓');
    } catch {
      setToast('Copy failed');
    }
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <div className="floaters">
      {toast && <div className="floater-toast">{toast}</div>}
      {showTop && (
        <button
          className="floater-btn to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp width={17} height={17} />
        </button>
      )}
      <button className="floater-btn" onClick={share}>
        <ShareIcon /> Share
      </button>
    </div>
  );
}
