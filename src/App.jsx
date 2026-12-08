import { useEffect } from 'react';
import './App.css';
import Work from './pages/Work';
import LandingPage from './pages/LandingPage';
import Projects from './pages/Projects';
import AboutMe from './pages/AboutMe';
import Sidebar from './components/Sidebar/Sidebar';

function App() {
  useEffect(() => {
    const container = document.querySelector('.snap-container');
    if (!container) return;

    const sections = Array.from(container.querySelectorAll('.snap-section'));

    // Track mobile breakpoint reactively via matchMedia
    const mq = window.matchMedia('(max-width: 768px)');
    let isMobile = mq.matches;
    const handleMqChange = (e) => {
      isMobile = e.matches;
    };
    mq.addEventListener('change', handleMqChange);

    // IntersectionObserver smoothly fades sections based on how visible they are
    const thresholds = Array.from({ length: 20 }, (_, i) => i / 19);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (isMobile) {
            // On mobile, sections are taller than viewport — just show them fully
            entry.target.style.opacity = 1;
            entry.target.classList.add('is-visible');
            return;
          }
          const ratio = entry.intersectionRatio;
          // Stay faded until 20% visible, then ramp to full by 60%
          const fadeStart = 0.2;
          const fadeEnd = 0.6;
          let opacity;
          if (ratio <= fadeStart) {
            opacity = 0;
          } else if (ratio >= fadeEnd) {
            opacity = 1;
          } else {
            opacity = (ratio - fadeStart) / (fadeEnd - fadeStart);
          }
          entry.target.style.opacity = opacity;

          if (ratio > 0.25) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { root: container, threshold: thresholds }
    );

    sections.forEach((section) => observer.observe(section));

    // Sidebar navigation — scroll to section using native smooth scroll
    const handleNavigate = (e) => {
      const targetId = e.detail;
      const targetSection = sections.find((s) => s.id === targetId);
      if (!targetSection) return;
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('navigate-section', handleNavigate);

    return () => {
      observer.disconnect();
      window.removeEventListener('navigate-section', handleNavigate);
      mq.removeEventListener('change', handleMqChange);
    };
  }, []);

  return (
    <>
      <Sidebar />
      <div className="snap-container">
        <div id="section-landing" className="snap-section">
          <LandingPage />
        </div>
        <div id="section-work" className="snap-section">
          <Work />
        </div>
        <div id="section-projects" className="snap-section">
          <Projects />
        </div>
        <div id="section-about" className="snap-section">
          <AboutMe />
        </div>
      </div>
    </>
  );
}

export default App;
