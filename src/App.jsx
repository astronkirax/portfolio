import { useEffect, useState, useCallback } from 'react';
import { tabs } from './data/content.js';
import Nav from './components/Nav.jsx';
import Floaters from './components/Floaters.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Services from './components/Services.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';

const PANELS = {
  home: Home,
  about: About,
  experience: Experience,
  skills: Skills,
  projects: Projects,
  services: Services,
  education: Education,
  contact: Contact,
};

const validTab = (t) => (tabs.some((x) => x.id === t) ? t : 'home');
const tabFromUrl = () => validTab(new URLSearchParams(window.location.search).get('tab'));

export default function App() {
  const [tab, setTab] = useState(tabFromUrl);

  // Keep state in sync with browser back/forward.
  useEffect(() => {
    const onPop = () => setTab(tabFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const goTo = useCallback(
    (id) => {
      const next = validTab(id);
      const url = new URL(window.location.href);
      if (next === 'home') url.searchParams.delete('tab');
      else url.searchParams.set('tab', next);
      window.history.pushState({}, '', url);
      setTab(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.title = `Sai Karthik Karra | ${tabs.find((t) => t.id === next)?.label}`;
    },
    []
  );

  const Panel = PANELS[tab] || Home;

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav active={tab} onNavigate={goTo} />
      <main id="main" className="shell">
        <div className="content">
          {/* key forces the rise animation to replay on tab change */}
          <div className="tab-panel" key={tab}>
            <Panel onNavigate={goTo} />
          </div>
        </div>
      </main>
      <Floaters />
    </>
  );
}
