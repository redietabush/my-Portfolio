import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import ProjectCover from './ProjectCover';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const lastFocused = useRef(null);

  useEffect(() => {
    if (!project) return;
    lastFocused.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // Simple focus trap
      if (e.key === 'Tab') {
        const dialog = document.getElementById('project-dialog');
        const focusables = dialog?.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocused.current?.focus?.();
    };
  }, [project, onClose]);

  const hasInfo = project && (project.summary || project.role || project.details?.length || project.tech?.length);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

          <motion.div
            id="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border bg-surface shadow-float border-hairline sm:rounded-3xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/70"
              aria-label="Close project details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/8] w-full">
              <ProjectCover project={project} large />
            </div>

            <div className="p-6 sm:p-8">
              {project.type && <p className="eyebrow">{project.type}</p>}
              <h3 id="project-dialog-title" className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                {project.title}
              </h3>

              {project.summary && <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>}

              {project.role && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-subtle">What I built</h4>
                  <p className="mt-2 leading-relaxed text-ink">{project.role}</p>
                </div>
              )}

              {project.details?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-subtle">Key features</h4>
                  <ul className="mt-3 space-y-2">
                    {project.details.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.tech?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-subtle">Built with</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!hasInfo && (
                <p className="mt-4 rounded-xl border border-dashed p-4 text-sm text-muted border-hairline">
                  A full write-up with screenshots and links for this project is on its way.
                </p>
              )}

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <ExternalLink className="h-4 w-4" />
                      Live demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                      <FontAwesomeIcon icon={faGithub} />
                      Source code
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
