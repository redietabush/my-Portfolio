import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Download, GraduationCap, MapPin } from 'lucide-react';
import { site } from '../data/site';
import Hero3D from '../components/Hero3D';

const builds = ['modern websites', 'web applications', 'practical digital solutions'];
const stack = ['React', 'JavaScript', 'Node.js', 'Express', 'Python', 'MongoDB', 'PostgreSQL'];
const ease = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export default function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % builds.length), 2800);
    return () => clearInterval(id);
  }, [reduce]);

  // One 3D canvas only: compact layout below the lg breakpoint
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const [first, ...rest] = site.name.split(' ');

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-24 sm:pt-28 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-24 lg:pt-28">
      {/* Subtle animated background: one slow, faint violet light */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute right-[-10%] top-[8%] h-[36rem] w-[36rem] rounded-full bg-violet/[0.10] blur-[120px] lg:right-[2%]"
          animate={reduce ? undefined : { x: [0, -60, 20, 0], y: [0, 40, -20, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="container-site relative grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        {/* 3D visual — above the text on mobile/tablet, right column on desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="order-first lg:order-last"
        >
          <Hero3D
            key={isDesktop ? 'desktop' : 'compact'}
            compact={!isDesktop}
            className="mx-auto aspect-[640/520] w-full max-w-[24rem] sm:max-w-[26rem] lg:-mr-10 lg:aspect-[1100/900] lg:max-w-none"
          />
        </motion.div>

        <div>
          <motion.div {...fadeUp(0)} className="mb-8 flex items-center gap-4 lg:mb-10">
            <img
              src="/avatar-160.webp"
              alt=""
              width="56"
              height="56"
              className="h-12 w-12 rounded-full border border-hairline object-cover sm:h-14 sm:w-14"
            />
            {site.available && (
              <span className="inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-medium text-muted border-hairline">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-success/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                {site.availabilityText}
              </span>
            )}
          </motion.div>

          <h1 className="font-display">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-[3.1rem] font-semibold leading-[0.95] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[5.5rem]"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease }}
              >
                {first}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block text-[3.1rem] font-semibold leading-[0.95] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[5.5rem]"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease }}
              >
                {rest.join(' ')}
                <span className="text-violet">.</span>
              </motion.span>
            </span>
            <motion.span
              {...fadeUp(0.45)}
              className="mt-6 block text-xl font-medium leading-snug tracking-[-0.02em] text-muted sm:text-2xl lg:text-[1.7rem]"
            >
              Frontend &amp; <span className="text-accent">Full-Stack</span> Web Developer
            </motion.span>
          </h1>

          <motion.p {...fadeUp(0.55)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I design and build{' '}
            <span className="relative inline-flex h-[1.6em] overflow-hidden align-bottom">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={builds[index]}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="whitespace-nowrap font-semibold text-ink"
                >
                  {builds[index]}.
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="mt-1 block">From clean, responsive interfaces to the APIs and databases behind them.</span>
          </motion.p>

          <motion.div {...fadeUp(0.65)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" onClick={() => go('projects')} className="btn-primary group !px-7 !py-3.5">
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button type="button" onClick={() => go('contact')} className="btn-ghost !px-7 !py-3.5">
              Contact Me
            </button>
            {site.cvUrl && (
              <a href={site.cvUrl} download className="btn-ghost !px-7 !py-3.5">
                <Download className="h-4 w-4" />
                Download CV
              </a>
            )}
          </motion.div>

          <motion.ul {...fadeUp(0.75)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-subtle" />
              Software Engineering · Addis Ababa University
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-subtle" />
              {site.location}
            </li>
          </motion.ul>
        </div>

      </div>

      {/* Stack strip */}
      <motion.div {...fadeUp(0.8)} className="container-site relative mt-14 lg:absolute lg:inset-x-0 lg:bottom-10 lg:mt-0">
        <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:gap-6 border-hairline">
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Core stack</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
            {stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
