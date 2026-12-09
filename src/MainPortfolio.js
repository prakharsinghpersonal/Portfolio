import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useOutletContext } from 'react-router-dom';
import PortfolioGallery from './components/PortfolioGallery';
import ProjectVisual from './components/ProjectVisual';
import { contactInfo, projects } from './data/projects';
import {
  experience,
  featuredProjects,
  hackathons,
  otherProjects,
  profiles,
} from './data/portfolioHighlights';
import './styles/Portfolio.css';
import './styles/LandingProfiles.css';

const publicPath = process.env.PUBLIC_URL;
const projectArchive = [
  { id: 'ai-ml', name: 'Applied machine learning', entries: projects.aiMl },
  { id: 'research', name: 'Published research', entries: projects.research },
  { id: 'misc', name: 'Web development', entries: projects.misc },
];

function Arrow({ external = false }) {
  return <span aria-hidden="true">{external ? '↗' : '→'}</span>;
}

function PlayIcon() {
  return <span className="pf-play-icon" aria-hidden="true" />;
}

function ExternalLink({ children, href, className }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}<Arrow external />
    </a>
  );
}

function FeaturedProject({ project, onPlay }) {
  return (
    <article className="pf-work-card">
      <div className="pf-work-visual">
        <ProjectVisual projectId={project.id} />
        {project.videoId && (
          <button
            className="pf-play-overlay"
            type="button"
            aria-label={`Play ${project.name} demo`}
            aria-haspopup="dialog"
            onClick={() => onPlay(project)}
          >
            <PlayIcon /> Watch demo
          </button>
        )}
      </div>
      <div className="pf-work-body">
        <p className="pf-label">{project.category}</p>
        <h2>{project.name}</h2>
        <p className="pf-work-summary">{project.description}</p>
        {project.award && <p className="pf-work-award">{project.award}</p>}
        <ul className="pf-tags" aria-label="Technologies">
          {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <div className="pf-work-links">
          {project.links.map(({ label, href }) => (
            <ExternalLink href={href} key={href}>{label}</ExternalLink>
          ))}
        </div>
      </div>
    </article>
  );
}

function Archive({ open }) {
  return (
    <details className="pf-archive" open={open}>
      <summary>Explore the project archive</summary>
      <div className="pf-archive-body">
        {otherProjects.map(({ name, description, href }) => (
          <article className="pf-archive-entry" key={name}>
            <h3><ExternalLink href={href}>{name}</ExternalLink></h3>
            <p>{description}</p>
          </article>
        ))}
        {projectArchive.map(({ id, name, entries }) => (
          <section className="pf-archive-group" id={id} key={id}>
            <h3 className="pf-label">{name}</h3>
            {entries.map((project) => (
              <details className="pf-archive-entry" key={project.id}>
                <summary>{project.title}</summary>
                <p>{project.description}</p>
                <ul className="pf-tags" aria-label="Technologies">
                  {project.techStack.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <div className="pf-archive-images">
                  {[...new Set([project.mainImage, ...project.gallery])].map((path) => (
                    <a href={`${publicPath}/${path}`} target="_blank" rel="noopener noreferrer" key={path}>
                      <img src={`${publicPath}/${path}`} alt={`${project.title} screenshot`} loading="lazy" />
                    </a>
                  ))}
                </div>
                <div className="pf-work-links">
                  {project.githubLink && <ExternalLink href={project.githubLink}>Source</ExternalLink>}
                  {project.demoLink && <ExternalLink href={project.demoLink}>Demo</ExternalLink>}
                  {project.websiteLink && <ExternalLink href={project.websiteLink}>Project site</ExternalLink>}
                </div>
              </details>
            ))}
          </section>
        ))}
      </div>
    </details>
  );
}

const pageLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Work' },
  { to: '/experience', label: 'Experience' },
  { to: '/hackathons', label: 'Hackathons' },
  { to: '/gallery', label: 'Photos' },
  { to: '/contact', label: 'Contact' },
];

const legacyLinks = new Map([
  ['#projects', '/projects'],
  ['#experience', '/experience'],
  ['#zoox', '/experience#zoox'],
  ['#hackathons', '/hackathons'],
  ['#gallery', '/gallery'],
  ['#contact', '/contact'],
  ...projectArchive.map(({ id }) => [`#${id}`, `/projects#${id}`]),
]);

export function LandingPage() {
  const { hash } = useLocation();
  const destination = legacyLinks.get(hash);
  if (destination) return <Navigate to={destination} replace />;

  return (
    <section id="about" className="pf-hero" aria-labelledby="pf-name">
      <div className="pf-intro">
        <p className="pf-kicker"><span aria-hidden="true" /> AI / ML Engineer <i aria-hidden="true">/</i> Bay Area</p>
        <h1 id="pf-name">Prakhar<br />Kumar Singh<span aria-hidden="true">.</span></h1>
        <p className="pf-intro-description">
          I build voice AI, document intelligence, and perception systems.
          At San José State, I research how robots coordinate under uncertainty.
        </p>
        <div className="pf-hero-actions">
          <Link className="pf-button pf-button-primary" to="/projects">Explore my work <Arrow /></Link>
          <Link className="pf-button pf-button-secondary" to="/resume">View résumé <Arrow /></Link>
        </div>
        <nav className="pf-landing-profiles" aria-label="Professional profiles">
          <ul>
            {profiles.map(({ name, href, mark }) => (
              <li key={name}>
                <ExternalLink href={href}>
                  <span className="pf-profile-mark" aria-hidden="true">{mark}</span>
                  <span>{name}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <figure className="pf-portrait">
        <img
          src={`${publicPath}/assets/portfolio/zoox-portrait.webp`}
          alt="Prakhar Singh standing beside a mint-green Zoox robotaxi"
          width="1236"
          height="1560"
          fetchPriority="high"
        />
        <figcaption><span aria-hidden="true" /> With a Zoox robotaxi in Las Vegas</figcaption>
      </figure>
      <div className="pf-career-strip">
        <Link to="/experience">
          <span className="pf-label">San José State University</span>
          <strong>Current Research Assistant</strong>
          <span className="pf-career-detail">Under Prof. Vishnu Pendyala</span>
          <Arrow />
        </Link>
        <Link to="/experience#zoox"><span className="pf-label">Zoox · Summer 2026</span><strong>Software Engineer Intern</strong><Arrow /></Link>
        <Link to="/hackathons"><span className="pf-label">Hackathon win</span><strong>DeveloperWeek 2026</strong><Arrow /></Link>
      </div>
    </section>
  );
}

export function ProjectsPage() {
  const { hash } = useLocation();
  const playVideo = useOutletContext();

  return (
    <section className="pf-section pf-page" id="projects" aria-labelledby="pf-work-title">
      <div className="pf-section-head">
        <h1 id="pf-work-title">Selected work<span aria-hidden="true">.</span></h1>
        <p>Voice AI, on-device models, and 3D perception</p>
      </div>
      <div className="pf-work-grid">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.id} project={project} onPlay={playVideo} />
        ))}
      </div>
      <Archive open={projectArchive.some(({ id }) => hash === `#${id}`)} />
    </section>
  );
}

export function ExperiencePage() {
  return (
    <section className="pf-section pf-page" id="experience" aria-labelledby="pf-experience-title">
      <div className="pf-section-head">
        <h1 id="pf-experience-title">Experience<span aria-hidden="true">.</span></h1>
        <Link className="pf-section-link" to="/resume">View résumé <Arrow /></Link>
      </div>
      <div className="pf-experience">
        <ol className="pf-timeline">
        {experience.map(({ company, title, period, description }) => (
            <li className="pf-role" id={company === 'Zoox' ? 'zoox' : undefined} key={`${company}-${title}`}>
              <div className="pf-role-meta">
                <span className="pf-label">{period}</span>
                <strong>{company}</strong>
              </div>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside className="pf-about-card" aria-labelledby="pf-about-title">
          <h2 id="pf-about-title">A little about me</h2>
          <p>I’m based in the San Francisco Bay Area and study Applied Data Intelligence at San José State University.</p>
          <p>My projects span clinical NLP, reinforcement learning, and computer vision. I’ve also published research comparing time-series and machine learning methods for cryptocurrency forecasting.</p>
          <ExternalLink className="pf-text-link" href="https://github.com/prakharsinghpersonal/myresearch">Read my research</ExternalLink>
        </aside>
      </div>
    </section>
  );
}

export function HackathonsPage() {
  const playVideo = useOutletContext();

  return (
    <section className="pf-section pf-page" id="hackathons" aria-labelledby="pf-hackathon-title">
      <div className="pf-section-head">
        <h1 id="pf-hackathon-title">Hackathons<span aria-hidden="true">.</span></h1>
        <ExternalLink className="pf-section-link" href="https://devpost.com/prakhar-connects">On Devpost</ExternalLink>
      </div>
      <div className="pf-hackathon-grid">
        {hackathons.map((project) => (
          <article className="pf-hackathon" key={project.name}>
            <p className="pf-label">{project.distinction}</p>
            <h2>{project.name}</h2>
            <p className="pf-hackathon-summary">{project.description}</p>
            <div className="pf-work-links">
              {project.videoId && (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`Watch ${project.name} demo`}
                  onClick={() => playVideo(project)}
                >
                  <PlayIcon /> Watch demo
                </button>
              )}
              <ExternalLink href={project.href}>Project</ExternalLink>
              {project.announcement && <ExternalLink href={project.announcement}>Team post</ExternalLink>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function GalleryPage() {
  return (
    <section className="pf-section pf-page" id="gallery" aria-labelledby="pf-gallery-title">
      <div className="pf-section-head">
        <h1 id="pf-gallery-title">In photos<span aria-hidden="true">.</span></h1>
        <p>Zoox, API World, and a robotaxi ride in Las Vegas</p>
      </div>
      <PortfolioGallery />
    </section>
  );
}

export function ContactPage() {
  return (
    <section className="pf-section pf-page pf-contact" id="contact" aria-labelledby="pf-contact-title">
      <div className="pf-contact-intro">
        <h1 id="pf-contact-title">Let’s connect<span aria-hidden="true">.</span></h1>
        <a href={`mailto:${contactInfo.email.personal}`} className="pf-button pf-button-primary">
          Say hello <Arrow external />
        </a>
      </div>
      <ul className="pf-profiles">
        {profiles.map(({ name, description, href }) => (
          <li key={name}>
            <ExternalLink href={href}><strong>{name}</strong><small>{description}</small></ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PortfolioLayout() {
  const { pathname, hash } = useLocation();
  const main = useRef(null);
  const previousPath = useRef(pathname);
  const videoDialog = useRef(null);
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const pathChanged = pathname !== previousPath.current;
    previousPath.current = pathname;
    document.title = pathname === '/'
      ? 'Prakhar Kumar Singh · AI/ML Engineer'
      : `${pageLinks.find(({ to }) => to === pathname)?.label ?? 'Portfolio'} · Prakhar Kumar Singh`;

    if (pathChanged && videoDialog.current.open) videoDialog.current.close();
    if (pathChanged) main.current.focus({ preventScroll: true });

    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'instant' });
    } else if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  function playVideo(project) {
    setVideo(project);
    videoDialog.current.showModal();
  }

  return (
    <div className="pf-site">
      <a className="pf-skip" href="#main-content">Skip to content</a>
      <header className="pf-header">
        <div className="pf-shell pf-header-inner">
          <Link to="/" className="pf-brand" aria-label="Prakhar Singh home">
            <span className="pf-monogram" aria-hidden="true">PS</span>
            <span>Prakhar Singh</span>
          </Link>
          <nav aria-label="Main navigation">
            {pageLinks.map(({ to, label }) => (
              <NavLink end to={to} key={to}>{label}</NavLink>
            ))}
          </nav>
          <Link className="pf-header-resume" to="/resume">Résumé <Arrow external /></Link>
        </div>
      </header>

      <main className="pf-shell pf-main" id="main-content" ref={main} tabIndex={-1}>
        <Outlet context={playVideo} />
      </main>

      <footer className="pf-shell pf-footer">
        <span>Prakhar Kumar Singh</span>
        {pathname === '/' ? <a href="#about">Back to top <span aria-hidden="true">↑</span></a> : <Link to="/">Back to home <Arrow /></Link>}
      </footer>

      <dialog
        className="pf-video-dialog"
        ref={videoDialog}
        aria-labelledby="pf-video-title"
        onClose={() => setVideo(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="pf-video-panel">
          <div className="pf-video-heading">
            <h2 id="pf-video-title">{video ? `${video.name} demo` : 'Project demo'}</h2>
            <form method="dialog"><button type="submit" aria-label="Close video">×</button></form>
          </div>
          {video && (
            <>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1`}
                title={`${video.name} project demo video`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <ExternalLink className="pf-text-link" href={`https://www.youtube.com/watch?v=${video.videoId}`}>Open on YouTube</ExternalLink>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}

export default PortfolioLayout;
