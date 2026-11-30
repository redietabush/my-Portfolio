import { motion } from 'framer-motion';
import { Code2, GraduationCap, Pill } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

// Experience & education timeline. Kept factual — independent work is described as such.
const timeline = [
  {
    kind: 'Practical work',
    title: 'Web Development',
    org: 'Independent & academic projects',
    period: 'Ongoing',
    icon: Code2,
    description:
      'Designing and building websites and web applications — including the projects in this portfolio. I also use AI-assisted tools for content, debugging and automating repetitive work.',
    tags: ['Websites', 'Web apps', 'UI/UX', 'AI-assisted content', 'Automation'],
  },
  {
    kind: 'Education',
    title: 'Software Engineering & Computing Technology',
    org: 'Addis Ababa University',
    period: '2021 — Present',
    icon: GraduationCap,
    description: 'Focused on modern software development, algorithms and web technologies.',
    tags: [],
  },
  {
    kind: 'Education',
    title: 'Pharmacy',
    org: 'St. Lideta Health Science and Business College',
    period: '2017 — 2021',
    icon: Pill,
    description: 'Comprehensive training in pharmaceutical sciences and healthcare.',
    tags: [],
  },
];

export default function Education() {
  return (
    <section id="experience" className="section">
      <div className="container-site">
        <SectionHeading eyebrow="Experience & education" title="The path" highlight="so far." />

        <ol className="relative ml-3 border-l md:ml-0 md:border-l-0 border-hairline">
          {/* Centre rail on larger screens */}
          <span
            className="absolute bottom-0 left-[11.5rem] top-0 hidden w-px bg-line/10 md:block"
            aria-hidden="true"
          />

          {timeline.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-10 pl-8 last:pb-0 md:grid md:grid-cols-[11.5rem_1fr] md:pl-0"
            >
              {/* Date column (desktop) */}
              <div className="hidden pr-10 pt-5 text-right md:block">
                <p className="font-mono text-sm text-ink">{item.period}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-subtle">{item.kind}</p>
              </div>

              {/* Node */}
              <span
                className="absolute -left-[0.8rem] top-5 flex h-6 w-6 items-center justify-center rounded-full border bg-bg md:left-[11.5rem] md:-translate-x-1/2 border-hairline"
                aria-hidden="true"
              >
                <span className={`h-2 w-2 rounded-full ${i === 0 ? 'bg-violet' : 'bg-subtle'}`} />
              </span>

              <article className="card group p-6 transition-colors duration-300 hover:border-line/20 md:ml-10">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-bg-alt text-muted border-hairline">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-subtle md:hidden">
                      {item.period} · {item.kind}
                    </p>
                    <h3 className="text-lg font-semibold text-ink sm:text-xl">{item.title}</h3>
                    <p className="text-sm text-muted">{item.org}</p>
                  </div>
                </div>
                <p className="mt-4 leading-relaxed text-muted">{item.description}</p>
                {item.tags.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
