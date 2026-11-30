import { motion } from 'framer-motion';
import { BookOpen, BedDouble, Boxes, CalendarHeart, Globe, Pill, School, Code2 } from 'lucide-react';

const icons = { BookOpen, BedDouble, Boxes, CalendarHeart, Globe, Pill, School };

/**
 * Real screenshot when `project.image` is set (shown inside a minimal browser frame);
 * otherwise a quiet neutral placeholder until the screenshot is added.
 */
export default function ProjectCover({ project, parallax }) {
  const Icon = icons[project.icon] ?? Code2;

  return (
    <div className="relative h-full w-full overflow-hidden bg-bg-alt">
      {/* `parallax` (from the card tilt) nudges the window against the tilt for a sense of depth */}
      <motion.div
        style={parallax}
        className="absolute inset-x-[7%] bottom-0 top-[9%] overflow-hidden rounded-t-xl border border-b-0 bg-surface border-hairline"
      >
        {/* Browser bar */}
        <div className="flex items-center gap-1.5 border-b px-3.5 py-2.5 border-hairline">
          <span className="h-2 w-2 rounded-full bg-line/15" />
          <span className="h-2 w-2 rounded-full bg-line/15" />
          <span className="h-2 w-2 rounded-full bg-line/15" />
          {project.liveUrl && (
            <span className="ml-3 truncate font-mono text-[10px] text-subtle">
              {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
          )}
        </div>

        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 pb-10 text-center" aria-hidden="true">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-bg-alt text-muted border-hairline">
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
              Screenshot coming soon
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
