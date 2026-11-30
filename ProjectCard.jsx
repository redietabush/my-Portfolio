import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import ProjectCover from './ProjectCover';
import useTilt from './useTilt';

function Links({ project, onOpen }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary !px-4 !py-2 text-[13px]"
        >
          Live Demo <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost !px-4 !py-2 text-[13px]"
        >
          <FontAwesomeIcon icon={faGithub} /> GitHub
        </a>
      )}
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="group/d inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
      >
        Details
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/d:-translate-y-0.5 group-hover/d:translate-x-0.5" />
      </button>
    </div>
  );
}

/** "What it is / What I built / Stack" — each row only appears when the data exists. */
function CaseStudy({ project, large }) {
  const rows = [
    { label: 'What it is', value: project.summary },
    { label: 'What I built', value: project.role },
  ].filter((r) => r.value);

  if (!rows.length && !project.tech?.length) {
    return <p className="text-sm text-subtle">Write-up coming soon.</p>;
  }

  return (
    <dl className={`grid gap-4 ${large ? 'text-[15px]' : 'text-sm'}`}>
      {rows.map((r) => (
        <div key={r.label}>
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{r.label}</dt>
          <dd className="mt-1.5 leading-relaxed text-muted">{r.value}</dd>
        </div>
      ))}
      {project.tech?.length > 0 && (
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Stack</dt>
          <dd className="mt-2">
            <ul className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      )}
    </dl>
  );
}

function Meta({ project, index, featured }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
      <span>{String(index + 1).padStart(2, '0')}</span>
      {project.type && (
        <>
          <span className="h-px w-4 bg-line/15" aria-hidden="true" />
          {project.type}
        </>
      )}
      {featured && (
        <span className="ml-auto rounded-full border px-2 py-0.5 text-[10px] text-ink border-hairline">Featured</span>
      )}
    </p>
  );
}

const reveal = (delay) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

/** Large, horizontal card for featured work. */
export function FeaturedProjectCard({ project, index, onOpen }) {
  const tilt = useTilt({ max: 2.5, shift: 12 });
  return (
    <motion.article {...reveal(0)} className="h-full">
      <motion.div
        {...tilt.handlers}
        style={tilt.style}
        className="card group grid h-full overflow-hidden transition-colors duration-300 hover:border-line/20 lg:grid-cols-[1.5fr_1fr]"
      >
        <button
          type="button"
          onClick={() => onOpen(project)}
          tabIndex={-1}
          aria-hidden="true"
          className="relative aspect-[16/10] overflow-hidden border-b lg:aspect-auto lg:min-h-[28rem] lg:border-b-0 lg:border-r border-hairline"
        >
          <ProjectCover project={project} parallax={tilt.parallax} />
        </button>

        <div className="flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
          <Meta project={project} index={index} featured />
          <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]">
            {project.title}
          </h3>
          <CaseStudy project={project} large />
          <div className="mt-auto pt-2">
            <Links project={project} onOpen={onOpen} />
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

/** Standard vertical card. */
export default function ProjectCard({ project, index, onOpen, delay = 0 }) {
  const tilt = useTilt({ max: 4, shift: 10 });
  return (
    <motion.article {...reveal(delay)} className="h-full">
      <motion.div
        {...tilt.handlers}
        style={tilt.style}
        whileHover={tilt.enabled ? { y: -4 } : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="card group flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-line/20"
      >
        <button
          type="button"
          onClick={() => onOpen(project)}
          tabIndex={-1}
          aria-hidden="true"
          className="relative aspect-[16/10] overflow-hidden border-b border-hairline"
        >
          <ProjectCover project={project} parallax={tilt.parallax} />
        </button>

        <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
          <Meta project={project} index={index} />
          <h3 className="text-xl font-semibold leading-snug tracking-[-0.025em] text-ink">{project.title}</h3>
          <CaseStudy project={project} />
          <div className="mt-auto pt-1">
            <Links project={project} onOpen={onOpen} />
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
