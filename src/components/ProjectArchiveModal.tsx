import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectArchiveModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectArchiveModal({ project, onClose }: ProjectArchiveModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const actionLinks =
    project?.links && project.links.length > 0
      ? project.links
      : project?.externalUrl
        ? [{ label: 'VISIT LIVE WEBSITE', url: project.externalUrl }]
        : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="archive-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
        >
          <motion.div
            className="archive-modal-sheet"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="archive-modal-header">
              <div className="mono-label">
                ARCHIVE FILE NO. {project.number} · {project.natureNote}
              </div>
              <button
                type="button"
                className="archive-modal-close mono-label"
                onClick={onClose}
                aria-label="Close project archive sheet"
              >
                CLOSE [ESC]
              </button>
            </div>

            <div className="archive-modal-title-row">
              <h3 id="archive-modal-title" className="archive-modal-title">
                {project.title}
              </h3>
            </div>

            <p className="mono-label archive-modal-category">{project.category}</p>

            <div className="archive-modal-visual">
              <ProjectVisual project={project} />
            </div>

            {project.archiveDetails.problem && (
              <div className="archive-modal-problem">
                <span className="mono-label archive-subhead">THE PROBLEM</span>
                <p>{project.archiveDetails.problem}</p>
              </div>
            )}

            <div className="archive-modal-grid">
              <div className="archive-modal-col">
                <span className="mono-label archive-subhead">CONTEXT</span>
                <p>{project.archiveDetails.context}</p>
              </div>
              <div className="archive-modal-col">
                <span className="mono-label archive-subhead">APPROACH &amp; NOTES</span>
                <p>{project.archiveDetails.notes}</p>
              </div>
            </div>

            <div className="archive-modal-focus">
              <span className="mono-label archive-subhead">EXPLORED AREAS</span>
              <div className="archive-focus-list">
                {project.archiveDetails.focus.map((item) => (
                  <span key={item} className="archive-focus-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {actionLinks.length > 0 && (
              <div className="archive-modal-footer">
                {actionLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="archive-external-cta underline-ink"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
