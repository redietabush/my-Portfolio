import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { navLinks, site } from '../data/site';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Mobile sheet: Escape closes it, page scroll is locked while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    if (id === 'home') return window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const linkProps = (id) => ({
    href: `#${id}`,
    onClick: (e) => {
      e.preventDefault();
      go(id);
    },
  });

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-site items-center justify-between rounded-full border py-2 pl-2 pr-2 transition-all duration-300 sm:pl-3 border-hairline ${
            scrolled ? 'bg-bg/80 shadow-float backdrop-blur-xl' : 'bg-bg/40 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <a {...linkProps('home')} className="group flex items-center gap-2.5 rounded-full pr-2" aria-label={`${site.name} — home`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-[13px] font-bold text-bg transition-transform duration-300 group-hover:rotate-[-8deg]">
              {site.initials}
            </span>
            <span className="font-display text-[15px] font-bold text-ink">
              {site.name.split(' ')[0]}
              <span className="hidden text-muted sm:inline"> {site.name.split(' ').slice(1).join(' ')}</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  {...linkProps(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={`relative block px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active === link.id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-violet"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="icon-btn h-9 w-9 border-transparent hover:border-hairline"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <a {...linkProps('contact')} className="btn-primary hidden !py-2 !pl-4 !pr-3.5 sm:inline-flex">
              Contact
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="icon-btn h-9 w-9 text-ink lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile / tablet menu — a full-height sheet rather than a squeezed dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-bg-alt/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-b-3xl border-b bg-bg px-5 pb-8 pt-5 border-hairline"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">Menu</span>
                <button type="button" onClick={() => setOpen(false)} className="icon-btn text-ink" aria-label="Close menu" autoFocus>
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="mt-6">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.04 }}
                    className="border-b border-hairline"
                  >
                    <a
                      {...linkProps(link.id)}
                      className={`flex items-center justify-between py-4 font-display text-2xl font-bold ${
                        active === link.id ? 'text-violet' : 'text-ink'
                      }`}
                    >
                      {link.label}
                      <span className="font-mono text-xs font-normal text-subtle">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a {...linkProps('contact')} className="btn-primary mt-8 w-full">
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
