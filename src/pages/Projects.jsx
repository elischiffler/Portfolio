import { useRef, useEffect, useState, useCallback } from 'react';
import {
  animate,
  motion as Motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  FaExternalLinkAlt,
  FaGithub,
  FaLaptopCode,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
} from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { SiGooglechrome } from 'react-icons/si';
import { MdSwipe } from 'react-icons/md';
import Crossfade from '../components/Crossfade/Crossfade';
import './Projects.css';

const projects = [
  {
    title: 'RoadtripsAreFun',
    description:
      'Full-stack road trip planner that uses AI to estimate stop attributes, then matches them to traveler interests to prioritize relevant places from a database-only Neon Postgres catalog. Mapbox supplies road routes; CP-SAT selects and schedules stops around opening-hours and access constraints. Deployed and hosted the FastAPI backend on AWS EC2, with the React frontend on Vercel.',
    tech: 'React · Python · FastAPI · Neon Postgres · CP-SAT · AWS EC2 · Vercel · CI/CD',
    images: [
      {
        src: '/images/projects/thumb/RoadTripsAreFunLanding.png',
        full: '/images/projects/full/RoadTripsAreFunLanding.png',
        alt: 'RoadtripsAreFun landing page',
      },
      {
        src: '/images/projects/thumb/RoadTripsAreFunItinerary.png',
        full: '/images/projects/full/RoadTripsAreFunItinerary.png',
        alt: 'RoadtripsAreFun generated itinerary',
      },
      {
        src: '/images/projects/thumb/RoadTripsAreFunMap.png',
        full: '/images/projects/full/RoadTripsAreFunMap.png',
        alt: 'RoadtripsAreFun route map',
      },
    ],
    links: [
      {
        href: 'https://roadtrips.elischiffler.dev/',
        icon: <FaExternalLinkAlt />,
        label: 'Live Site',
      },
      {
        href: 'https://github.com/elischiffler/RoadtripsAreFun',
        icon: <FaGithub />,
        label: 'GitHub',
      },
    ],
    login: { email: 'schifflereli@gmail.com', password: 'Testing1!' },
  },
  {
    title: 'UMami',
    description:
      'Student-run "Yelp for Cal Poly dining" with verified student reviews, nutrition labels, allergen info, and real-time restaurant hours. Features an interactive campus map with one-click Google Maps directions, automated menu scrapers, photo uploads, and a social following system.',
    tech: 'React · Node.js · Express · Supabase · PostgreSQL · Jest · Cypress · CI/CD · Vercel',
    images: [
      {
        src: '/images/projects/thumb/UMamiLanding.png',
        full: '/images/projects/full/UMamiLanding.png',
        alt: 'UMami landing page',
      },
      {
        src: '/images/projects/thumb/UMamiRestaurant.png',
        full: '/images/projects/full/UMamiRestaurant.png',
        alt: 'UMami restaurant page',
      },
      {
        src: '/images/projects/thumb/UMamiNutrition.png',
        full: '/images/projects/full/UMamiNutrition.png',
        alt: 'UMami nutrition details',
      },
      {
        src: '/images/projects/thumb/UMamiProfile.png',
        full: '/images/projects/full/UMamiProfile.png',
        alt: 'UMami user profile',
      },
    ],
    links: [
      {
        href: 'https://umami.elischiffler.dev/',
        icon: <FaExternalLinkAlt />,
        label: 'Live Site',
      },
      {
        href: 'https://github.com/elischiffler/UMami',
        icon: <FaGithub />,
        label: 'GitHub',
      },
    ],
    login: { email: 'schifflereli@gmail.com', password: 'Testing1!' },
  },
  {
    title: 'Mentro',
    description:
      'Chrome extension that scores your AI prompts in real time across ChatGPT, Gemini, Perplexity, and Claude. Uses a hybrid engine combining instant heuristic analysis with async LLM feedback to surface actionable suggestions before you hit send.',
    tech: 'TypeScript · React · Chrome MV3 · Vite · Supabase · LLM APIs · Vitest · Playwright · CI/CD',
    images: [
      {
        src: '/images/projects/thumb/MentroChatGPT.png',
        full: '/images/projects/full/MentroChatGPT.png',
        alt: 'Mentro scoring on ChatGPT',
      },
      {
        src: '/images/projects/thumb/MentroGemini.png',
        full: '/images/projects/full/MentroGemini.png',
        alt: 'Mentro scoring on Gemini',
      },
      {
        src: '/images/projects/thumb/MentroClaude.png',
        full: '/images/projects/full/MentroClaude.png',
        alt: 'Mentro scoring on Claude',
      },
    ],
    links: [
      {
        href: 'https://chromewebstore.google.com/detail/oknpipjgkmhngeehonojkmeioigiiljb',
        icon: <SiGooglechrome />,
        label: 'Chrome Store',
      },
      {
        href: 'https://github.com/orgs/Mentro-PromptAnalyzer/repositories',
        icon: <FaGithub />,
        label: 'GitHub',
      },
    ],
  },
  {
    title: 'IBM Quantum Benchmarking Tool',
    description:
      'Python CLI tool that automates randomized benchmarking across IBM Quantum superconducting processors. Measured gate fidelity and Error Per Clifford scores on ibm_marrakesh, ibm_fez, and ibm_torino, identifying optimal run windows (lowest error near 11 PM, spikes at 7 AM and 8 PM) and discovering that marrakesh is best suited for complex, time-intensive calculations due to its stability under extended runtimes.',
    tech: 'Python · Qiskit · IBM Quantum API · Data Analysis · CLI',
    images: [
      {
        src: '/images/projects/thumb/QCCTerminal.png',
        full: '/images/projects/full/QCCTerminal.png',
        alt: 'IBM Quantum benchmarking script running',
      },
      {
        src: '/images/projects/thumb/QCCSpreadsheet.png',
        full: '/images/projects/full/QCCSpreadsheet.png',
        alt: 'IBM Quantum benchmarking results data',
      },
      {
        src: '/images/projects/thumb/QCCIBMPlatform.png',
        full: '/images/projects/full/QCCIBMPlatform.png',
        alt: 'IBM Quantum platform dashboard',
      },
      {
        src: '/images/projects/thumb/QCCPlot.png',
        full: '/images/projects/full/QCCPlot.png',
        alt: 'IBM Quantum benchmarking results plot',
      },
    ],
    links: [
      {
        href: 'https://github.com/elischiffler/QCC-IBM-ErrorCode-Project',
        icon: <FaGithub />,
        label: 'GitHub',
      },
    ],
  },
];
const Projects = () => {
  const position = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const carouselRef = useRef(null);
  const hasEnteredView = useInView(carouselRef, { once: true, amount: 0.4 });
  const [hintDismissed, setHintDismissed] = useState(false);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const [pressed, setPressed] = useState(false);
  const [selected, setSelected] = useState(0);
  const active =
    ((selected % projects.length) + projects.length) % projects.length;
  const [lightbox, setLightbox] = useState(null);

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return;
    setHintDismissed(true);
    suppressClick.current = false;
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      start: position.get(),
      stride: Math.min(360, event.currentTarget.clientWidth * 0.65),
      dragging: false,
    };
    // Keep a simple click targeted at the original link or image.
    event.target.setPointerCapture(event.pointerId);
    setPressed(true);
  }

  function moveDrag(event) {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.dragging) {
      if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(event.clientY - drag.y))
        return;
      position.stop();
      drag.start = position.get();
      drag.dragging = true;
      suppressClick.current = true;
    }
    position.set(drag.start - dx / drag.stride);
  }

  function endDrag(event) {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;
    gesture.current = null;
    setPressed(false);
    if (!drag.dragging) return;
    const current = position.get();
    const projection =
      event.type === 'pointerup'
        ? Math.max(-0.35, Math.min(0.35, position.getVelocity() * 0.12))
        : 0;
    rotateTo(Math.round(current + projection));
  }

  function stepProject(direction) {
    setHintDismissed(true);
    rotateTo(selected + direction);
  }

  function rotateTo(target) {
    setSelected(target);
    if (reducedMotion) position.set(target);
    else
      animate(position, target, {
        type: 'spring',
        stiffness: 320,
        damping: 34,
      });
  }

  const openLightbox = useCallback((images, index = 0) => {
    setLightbox({ images, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const lightboxPrev = useCallback(() => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index - 1 + prev.images.length) % prev.images.length,
    }));
  }, []);

  const lightboxNext = useCallback(() => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % prev.images.length,
    }));
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, closeLightbox, lightboxPrev, lightboxNext]);

  const cards = projects.map((project, i) => (
    <article
      key={project.title}
      className="project-card"
      style={{ '--slot': i }}
      inert={i !== active}
      data-current={i === active}
    >
      <div
        className="project-crossfade-wrapper"
        role="button"
        tabIndex={0}
        aria-label={`View ${project.title} images`}
        onClick={() => openLightbox(project.images)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(project.images);
          }
        }}
      >
        <Crossfade
          images={project.images}
          interval={3500}
          className="project-crossfade"
        />
        {i === active && hasEnteredView && !hintDismissed && (
          <span
            className="project-drag-hint"
            aria-hidden="true"
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) setHintDismissed(true);
            }}
          >
            <MdSwipe />
          </span>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        {project.login && (
          <div className="dummy-login">
            <strong>Try it:</strong> {project.login.email} &nbsp;/&nbsp;{' '}
            {project.login.password}
          </div>
        )}

        <p className="project-tech">{project.tech}</p>

        <div className="project-links">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-button"
            >
              {link.icon}
              {link.label}
            </a>
          ))}
          <span className="project-number" aria-label={`Project ${i + 1}`}>
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
      </div>
    </article>
  ));

  return (
    <div className="projects">
      <div className="page-header">
        <h1 className="page-title">
          Projects
          <FaLaptopCode className="page-header-icon" aria-hidden="true" />
        </h1>
        <div className="page-header-line" />
      </div>

      <Motion.div
        ref={carouselRef}
        id="project-carousel"
        className="project-carousel"
        role="region"
        aria-label="Projects"
        aria-roledescription="carousel"
        data-pressed={pressed}
        style={{
          '--position': position,
          '--step': `${360 / projects.length}deg`,
        }}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onDragStartCapture={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {cards}
      </Motion.div>
      <button
        type="button"
        className="project-arrow project-previous"
        aria-label="Previous project"
        aria-controls="project-carousel"
        onClick={() => stepProject(-1)}
      >
        <FiChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="project-arrow project-next"
        aria-label="Next project"
        aria-controls="project-carousel"
        onClick={() => stepProject(1)}
      >
        <FiChevronRight aria-hidden="true" />
      </button>

      {/* Lightbox overlay */}
      {lightbox &&
        createPortal(
          <div className="lightbox-overlay" onClick={closeLightbox}>
            <button
              className="lightbox-close"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              aria-label="Close lightbox"
            >
              <FaTimes />
            </button>

            <img
              src={
                lightbox.images[lightbox.index].full ||
                lightbox.images[lightbox.index].src
              }
              alt={lightbox.images[lightbox.index].alt}
              className="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />

            <div
              className="lightbox-controls"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="lightbox-arrow lightbox-arrow--left"
                onClick={lightboxPrev}
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>

              <div className="lightbox-counter">
                {lightbox.index + 1} / {lightbox.images.length}
              </div>

              <button
                className="lightbox-arrow lightbox-arrow--right"
                onClick={lightboxNext}
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Projects;
