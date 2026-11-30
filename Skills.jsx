import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { skillGroups } from '../data/skills';

export default function Skills() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const group = skillGroups[active];

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e) => {
    const last = skillGroups.length - 1;
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = active === last ? 0 : active + 1;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = active === 0 ? last : active - 1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="skills" className="section section-alt">
      <div className="container-site">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit I"
          highlight="build with."
          description="Grouped by where they fit in a project — pick a category to explore."
        />

        <Reveal className="grid gap-4 lg:grid-cols-[17rem_1fr] lg:gap-6">
          {/* Category tabs — horizontal scroll on mobile, vertical list on desktop */}
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible"
          >
            {skillGroups.map((g, i) => {
              const selected = i === active;
              return (
                <button
                  key={g.title}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  id={`skill-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="skill-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors duration-200 lg:px-5 lg:py-4 ${
                    selected
                      ? 'border-violet/40 text-ink'
                      : 'bg-surface/50 text-muted border-hairline hover:text-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-tab-bg"
                      className="absolute inset-0 -z-0 rounded-xl bg-violet/[0.1]"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <FontAwesomeIcon
                    icon={g.icon}
                    className={`relative h-4 w-4 ${selected ? 'text-violet' : 'text-subtle'}`}
                  />
                  <span className="relative whitespace-nowrap">{g.title}</span>
                  <span className="relative ml-auto hidden font-mono text-xs font-normal text-subtle lg:inline">
                    {String(g.skills.length).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${active}`}
            className="card relative min-h-[18rem] overflow-hidden p-6 sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">{group.title}</h3>
                    <p className="mt-2 max-w-md text-muted">{group.blurb}</p>
                  </div>
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-muted border-hairline sm:flex">
                    <FontAwesomeIcon icon={group.icon} className="h-5 w-5" />
                  </span>
                </div>

                <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {group.skills.map((skill, i) => (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.04 * i }}
                      className="group flex items-center gap-3 rounded-xl border bg-bg-alt/60 p-3.5 transition-colors duration-200 border-hairline hover:border-line/20 sm:p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-muted transition-colors duration-200 group-hover:text-ink">
                        <FontAwesomeIcon icon={skill.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold leading-tight text-ink">{skill.name}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Everything at a glance (helps scanning + SEO; no ratings) */}
        <Reveal delay={0.1} className="mt-8">
          <p className="text-sm leading-relaxed text-subtle">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em]">All skills — </span>
            {skillGroups.flatMap((g) => g.skills.map((s) => s.name)).join(' · ')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
