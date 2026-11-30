import { motion } from 'framer-motion';
import { Code2, Layers, PenTool, Puzzle, Sparkles, Workflow } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const highlights = [
  {
    icon: Code2,
    title: 'Practical web development',
    text: 'Building real websites and applications, not just tutorials.',
  },
  {
    icon: Layers,
    title: 'Frontend & backend',
    text: 'Comfortable moving between the interface, the API and the database.',
  },
  {
    icon: PenTool,
    title: 'UI/UX design',
    text: 'Clear layouts and interactions that feel simple to use.',
  },
  {
    icon: Puzzle,
    title: 'Problem-solving',
    text: 'Breaking messy requirements into something that works.',
  },
  {
    icon: Sparkles,
    title: 'AI-assisted development',
    text: 'Using AI tools to prototype, debug and ship faster.',
  },
  {
    icon: Workflow,
    title: 'Automation',
    text: 'Removing repetitive work with scripts and smart tooling.',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-site">
        <SectionHeading eyebrow="About me" title="Building for the web," highlight="end to end." />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Photo */}
          <Reveal className="relative mx-auto w-full max-w-sm lg:mx-0">
            <div className="group relative overflow-hidden rounded-3xl border border-hairline">
              <img
                src="/campus-900.webp"
                srcSet="/campus-560.webp 560w, /campus-900.webp 900w"
                sizes="(min-width: 1024px) 384px, 90vw"
                alt="Rediet Abayneh at Addis Ababa University"
                loading="lazy"
                decoding="async"
                width="900"
                height="1600"
                className="aspect-[4/5] w-full object-cover object-[50%_42%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">Currently studying</p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  Software Engineering &amp; Computing Technology
                </p>
                <p className="text-sm text-white/75">Addis Ababa University</p>
              </div>
            </div>
          </Reveal>

          {/* Story + highlights */}
          <div>
            <Reveal delay={0.05} className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I&apos;m a web developer studying{' '}
                <span className="text-ink">Software Engineering and Computing Technology</span> at Addis Ababa
                University. I enjoy working across the whole stack — shaping interfaces that feel simple to use, then
                building the logic and data that make them work.
              </p>
              <p>
                Before software, I trained in pharmacy. That background gave me a careful, detail-oriented way of
                approaching problems and a lasting interest in technology that serves real people — especially in
                healthcare.
              </p>
              <p>
                Today I focus on building real-world websites and applications, I care about good UI/UX, and I use{' '}
                <span className="text-ink">AI-assisted development and automation</span> to move faster while still
                understanding every line I ship.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, i) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                  className="card group flex gap-4 p-4 transition-colors duration-300 hover:border-line/20"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-bg-alt text-muted border-hairline transition-colors duration-300 group-hover:text-ink">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block font-medium text-ink">{item.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-muted">{item.text}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
