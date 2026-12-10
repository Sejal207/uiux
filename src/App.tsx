import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  SITE_META,
  PROJECTS,
  ABOUT_CONTENT,
  EXPERIENCE,
  CONTACT_CONTENT,
  type ProjectItem,
} from './data/portfolio';
import { HeroSculpture3D } from './components/HeroSculpture3D';
import { CustomCursor } from './components/CustomCursor';
import { ProjectVisual } from './components/ProjectVisuals';
import { ProjectArchiveModal } from './components/ProjectArchiveModal';
import { RevealFade, RevealMask } from './components/RevealText';

function ProjectCard({
  project,
  index,
  onSelectArchive,
}: {
  project: ProjectItem;
  index: number;
  onSelectArchive: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [index % 2 === 0 ? 18 : 28, index % 2 === 0 ? -18 : -28]
  );

  const isExternal = Boolean(project.externalUrl);

  const handleCardActivate = () => {
    if (!isExternal) {
      onSelectArchive(project);
    }
  };

  return (
    <article
      ref={cardRef}
      className={`project-spread project-spread--${index + 1}`}
    >
      <div className="project-meta-rail">
        <span className="mono-label project-num">NO. {project.number}</span>
      </div>

      <motion.div
        style={{ y: parallaxY }}
        className="project-visual-column"
      >
        {isExternal ? (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-visual-frame project-frame-tone--${index + 1}`}
            data-cursor="view"
            aria-label={`Open ${project.title} live website`}
          >
            <div className="project-visual-inner">
              <ProjectVisual project={project} />
            </div>
          </a>
        ) : (
          <button
            type="button"
            onClick={handleCardActivate}
            className={`project-visual-frame project-frame-tone--${index + 1}`}
            data-cursor="view"
            aria-label={`View archive details for ${project.title}`}
          >
            <div className="project-visual-inner">
              <ProjectVisual project={project} />
            </div>
          </button>
        )}
      </motion.div>

      <div className="project-editorial-column">
        <div className="project-header-tags">
          <span className="mono-label project-category">{project.category}</span>
          {project.badge && (
            <span className="mono-label project-badge">{project.badge}</span>
          )}
        </div>

        <h3 className="project-title">
          {isExternal ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-title-link"
            >
              <span>{project.title}</span>
              <span className="project-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleCardActivate}
              className="project-title-link"
            >
              <span>{project.title}</span>
              <span className="project-arrow" aria-hidden="true">
                →
              </span>
            </button>
          )}
        </h3>

        <p className="project-description">{project.description}</p>

        <div className="project-actions-row">
          {isExternal ? (
            <>
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-primary-cta mono-label"
              >
                VISIT LIVE WEBSITE ↗
              </a>
              {project.links
                ?.filter((link) => link.url !== project.externalUrl)
                .map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label project-archive-trigger underline-ink"
                  >
                    {link.label} ↗
                  </a>
                ))}
              <button
                type="button"
                className="mono-label project-archive-trigger underline-ink"
                onClick={() => onSelectArchive(project)}
              >
                ARCHIVE NOTE
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="project-primary-cta mono-label"
                onClick={handleCardActivate}
              >
                EXPLORE PROJECT →
              </button>
              {project.links?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label project-archive-trigger underline-ink"
                >
                  {link.label} ↗
                </a>
              ))}
            </>
          )}
        </div>

        <div className="project-footnote-row">
          <span className="mono-label project-nature">{project.natureNote}</span>
        </div>
      </div>
    </article>
  );
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeExpIndex, setActiveExpIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <div className="paper-grain-overlay" aria-hidden="true" />
      <div className="paper-vignette" aria-hidden="true" />
      <CustomCursor />

      <div className="portfolio-root" id="top">
        {/* TOP NAVIGATION */}
        <header className="site-header">
          <div className="editorial-container header-inner">
            <a href="#top" className="brand-mark" aria-label="Sejal Gupta home">
              <span className="brand-name">{SITE_META.name}</span>
              <span className="brand-role">{SITE_META.role}</span>
            </a>

            <nav className="site-nav" aria-label="Primary navigation">
              <a href="#work" className="nav-link underline-ink">
                WORK
              </a>
              <a href="#about" className="nav-link underline-ink">
                ABOUT
              </a>
              <a href="#contact" className="nav-link underline-ink">
                CONTACT
              </a>
            </nav>
          </div>
        </header>

        <main>
          {/* 1. HERO / INTRODUCTION */}
          <section className="hero-section" aria-labelledby="hero-heading">
            <div className="editorial-container hero-grid">
              {/* Top left & right editorial annotations */}
              <div className="hero-annotations-bar">
                <span className="mono-label annotation-item">
                  {SITE_META.annotations.figure}
                </span>
                <span className="mono-label annotation-item annotation-right">
                  {SITE_META.annotations.practice}
                </span>
              </div>

              {/* Central Interactive 3D Composition */}
              <div className="hero-stage">
                <div className="hero-sculpture-wrap">
                  <HeroSculpture3D />
                </div>

                {/* Oversized Editorial Typography */}
                <div className="hero-typography-layer">
                  <motion.h1
                    id="hero-heading"
                    className="hero-display-heading"
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="hero-line">Making</span>
                    <span className="hero-line hero-line-indent">
                      <em className="serif-italic-shift">sense of</em>
                    </span>
                    <span className="hero-line">beautiful</span>
                    <span className="hero-line hero-line-end">
                      <em className="serif-italic-shift">things.</em>
                    </span>
                  </motion.h1>
                </div>
              </div>

              {/* Lower Hero Identity & Recruiter Hook */}
              <div className="hero-bottom-band">
                <motion.div
                  className="hero-identity-col"
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="hero-identity-line">{SITE_META.identityLine}</p>
                  <p className="hero-central-thesis">{SITE_META.centralIdea}</p>
                </motion.div>

                <motion.div
                  className="hero-supporting-col"
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="hero-supporting-text">{SITE_META.heroSupporting}</p>
                </motion.div>

                <div className="hero-cta-col">
                  <a
                    href="#work"
                    className="hero-work-pill mono-label"
                    aria-label="Scroll to selected works"
                  >
                    <span>SELECTED WORKS (04)</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 2. SELECTED WORKS — HIGHLIGHTED DARK WALNUT GALLERY */}
          <section id="work" className="works-section" aria-labelledby="works-heading">
            <div className="editorial-container">
              <div className="works-header-band">
                <div className="section-intro-row works-intro-row">
                  <div className="section-label-col">
                    <span className="mono-label works-index-pill">
                      01 / SELECTED ARCHIVE · 04 WORKS
                    </span>
                  </div>
                  <div className="section-title-col">
                    <RevealMask>
                      <h2 id="works-heading" className="section-heading works-heading">
                        Some things{' '}
                        <em className="serif-italic-shift works-heading-italic">
                          I&apos;ve made.
                        </em>
                      </h2>
                    </RevealMask>
                    <RevealFade delay={0.1}>
                      <p className="section-caption works-caption">
                        A collection of experiments, interfaces, identities and ideas.
                      </p>
                    </RevealFade>
                  </div>
                </div>
              </div>

              <div className="works-editorial-list">
                {PROJECTS.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelectArchive={setSelectedProject}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 3. ABOUT — WARM IVORY EDITORIAL SPREAD */}
          <section id="about" className="about-section" aria-labelledby="about-heading">
            <div className="editorial-container">
              <div className="section-intro-row">
                <div className="section-label-col">
                  <span className="mono-label section-index">02 / PERSONAL NOTES</span>
                </div>
                <div className="section-title-col">
                  <RevealMask>
                    <h2 id="about-heading" className="section-heading">
                      A little about the person{' '}
                      <em className="serif-italic-shift">behind the pixels.</em>
                    </h2>
                  </RevealMask>
                </div>
              </div>

              <div className="about-split-grid">
                {/* Left: Editable Vintage Film Portrait Placeholder */}
                <RevealFade className="about-portrait-col">
                  <figure className="portrait-plate">
                    <div className="portrait-frame">
                      <span className="reg-mark tl" aria-hidden="true">+</span>
                      <span className="reg-mark tr" aria-hidden="true">+</span>
                      <span className="reg-mark bl" aria-hidden="true">+</span>
                      <span className="reg-mark br" aria-hidden="true">+</span>

                      {ABOUT_CONTENT.portraitImageSrc ? (
                        <img
                          src={ABOUT_CONTENT.portraitImageSrc}
                          alt="Sejal Gupta"
                          loading="lazy"
                          className="portrait-real-image"
                        />
                      ) : (
                        <div className="portrait-placeholder-composition">
                          <div className="portrait-arch-silhouette" />
                          <div className="portrait-grain-frame" />
                          <div className="portrait-placeholder-label">
                            <span className="mono-label">EDITABLE PHOTOGRAPH SLOT</span>
                            <p className="portrait-placeholder-sub">
                              Replace via <code>portraitImageSrc</code> in{' '}
                              <code>src/data/portfolio.ts</code>
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    <figcaption className="mono-label portrait-caption">
                      {ABOUT_CONTENT.portraitCaption}
                    </figcaption>
                  </figure>
                </RevealFade>

                {/* Right: Personal Bio Copy */}
                <RevealFade delay={0.12} className="about-copy-col">
                  <p className="about-salutation">{ABOUT_CONTENT.salutation}</p>

                  <div className="about-paragraphs">
                    {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  <ul className="identity-pills" aria-label="Areas of practice">
                    {ABOUT_CONTENT.labels.map((label) => (
                      <li key={label} className="mono-label identity-pill">
                        {label}
                      </li>
                    ))}
                  </ul>
                </RevealFade>
              </div>
            </div>
          </section>

          {/* 4. EXPERIENCE — AGED PARCHMENT TIMELINE */}
          <section
            id="experience"
            className="experience-section"
            aria-labelledby="experience-heading"
          >
            <div className="editorial-container">
              <div className="section-intro-row">
                <div className="section-label-col">
                  <span className="mono-label section-index">03 / INVOLVEMENT</span>
                </div>
                <div className="section-title-col">
                  <RevealMask>
                    <h2 id="experience-heading" className="section-heading">
                      Things <em className="serif-italic-shift">I&apos;ve been part of.</em>
                    </h2>
                  </RevealMask>
                </div>
              </div>

              <div className="timeline-container">
                <div className="timeline-spine" aria-hidden="true" />
                {EXPERIENCE.map((entry, idx) => {
                  const isExpanded = activeExpIndex === idx;
                  return (
                    <RevealFade key={entry.number} delay={idx * 0.08}>
                      <div
                        className={`timeline-entry ${isExpanded ? 'is-active' : ''}`}
                        onMouseEnter={() => setActiveExpIndex(idx)}
                        onMouseLeave={() => setActiveExpIndex(null)}
                        onFocus={() => setActiveExpIndex(idx)}
                        onBlur={() => setActiveExpIndex(null)}
                        tabIndex={0}
                      >
                        <div className="timeline-marker" aria-hidden="true" />

                        <div className="timeline-meta-col">
                          <span className="mono-label timeline-number">
                            {entry.number} — {entry.organization}
                          </span>
                          <span className="mono-label timeline-period">
                            {entry.period}
                          </span>
                        </div>

                        <div className="timeline-body-col">
                          <h3 className="timeline-role">{entry.role}</h3>
                          <p className="timeline-desc">{entry.description}</p>

                          <div
                            className={`timeline-focus-reveal ${
                              isExpanded ? 'is-visible' : ''
                            }`}
                          >
                            {entry.focusTags.map((tag) => (
                              <span key={tag} className="mono-label timeline-focus-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </RevealFade>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* 5. CONTACT / FOOTER */}
        <footer id="contact" className="contact-section">
          <div className="editorial-container">
            <div className="contact-top-meta">
              <span className="mono-label">04 / CORRESPONDENCE</span>
              <span className="mono-label">COLOPHON · EDITION 2026</span>
            </div>

            <div className="contact-main-grid">
              <div className="contact-headline-col">
                <RevealMask>
                  <h2 className="contact-heading">
                    Have something{' '}
                    <em className="serif-italic-shift">interesting</em> in mind?
                  </h2>
                </RevealMask>
                <RevealFade delay={0.1}>
                  <p className="contact-supporting">{CONTACT_CONTENT.supporting}</p>
                </RevealFade>
              </div>

              <div className="contact-links-col">
                <ul className="contact-link-list">
                  {CONTACT_CONTENT.links.map((item) => (
                    <li key={item.label} className="contact-link-row">
                      <span className="mono-label contact-link-kicker">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={
                            item.href.startsWith('http')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="contact-link-anchor underline-ink"
                        >
                          <span>{item.displayValue}</span>
                          <span className="contact-link-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      ) : (
                        <span
                          className="contact-link-anchor is-placeholder underline-ink"
                          title={`Update ${item.label} in src/data/portfolio.ts`}
                        >
                          <span>{item.displayValue}</span>
                          <span className="contact-link-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="contact-footer-bar">
              <div className="footer-credits">
                <span className="mono-label">{SITE_META.footerLine}</span>
                <span className="mono-label footer-copy">{SITE_META.copyright}</span>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="back-to-top-btn mono-label underline-ink"
                aria-label="Scroll back to top"
              >
                ↑ BACK TO TOP
              </button>
            </div>
          </div>
        </footer>
      </div>

      <ProjectArchiveModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
