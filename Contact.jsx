import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, CircleAlert, Check, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedinIn, faTelegram } from '@fortawesome/free-brands-svg-icons';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { site } from '../data/site';

const contactCards = [
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    icon: <Mail className="h-5 w-5" strokeWidth={1.75} />,
  },
  {
    label: site.socials.linkedin.label,
    value: site.socials.linkedin.handle,
    href: site.socials.linkedin.url,
    icon: <FontAwesomeIcon icon={faLinkedinIn} className="h-4 w-4" />,
    external: true,
  },
  {
    label: site.socials.github.label,
    value: `github.com/${site.socials.github.handle}`,
    href: site.socials.github.url,
    icon: <FontAwesomeIcon icon={faGithub} className="h-5 w-5" />,
    external: true,
  },
  {
    label: site.socials.telegram.label,
    value: site.socials.telegram.handle,
    href: site.socials.telegram.url,
    icon: <FontAwesomeIcon icon={faTelegram} className="h-5 w-5" />,
    external: true,
  },
];

const inputClass =
  'w-full rounded-xl border bg-bg-alt/60 px-4 py-3 text-ink placeholder:text-subtle transition-colors duration-200 border-hairline focus:border-violet/60 focus:bg-bg-alt focus:outline-none focus:ring-2 focus:ring-violet/25';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const update = (field) => (e) => setFormData((d) => ({ ...d, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('message', formData.message);
      payload.append('_subject', `Portfolio message from ${formData.name || 'Someone'}`);
      payload.append('_captcha', 'false');
      payload.append('_template', 'table');

      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact"
          title="Have a project in mind?"
          highlight="Let's talk."
          description="Whether it's a website, a web app or an idea you want to explore, I'd be glad to hear about it."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Contact cards */}
          <div className="space-y-3">
            {contactCards.map((card, i) => (
              <Reveal key={card.label} delay={0.05 * i}>
                <a
                  href={card.href}
                  {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="card group flex items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-line/20"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-bg-alt text-muted border-hairline transition-colors duration-200 group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                    {card.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs uppercase tracking-wider text-subtle">{card.label}</span>
                    <span className="block truncate font-medium text-ink">{card.value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="flex items-center gap-3 px-4 pt-3 text-sm text-muted">
                <MapPin className="h-4 w-4 text-subtle" />
                Based in {site.location}
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="card relative p-6 sm:p-8" noValidate={false}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-muted">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={update('name')}
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={update('email')}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={update('message')}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell me a little about what you're working on…"
                />
              </div>

              <div className="mt-6 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div aria-live="polite" className="min-h-[1.25rem] text-sm">
                  <AnimatePresence mode="wait">
                    {status === 'sent' && (
                      <motion.p
                        key="sent"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-success"
                      >
                        <Check className="h-4 w-4" /> Thanks! Your message is on its way.
                      </motion.p>
                    )}
                    {status === 'error' && (
                      <motion.p
                        key="error"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-rose-400"
                      >
                        <CircleAlert className="h-4 w-4 shrink-0" />
                        <span>
                          Couldn&apos;t send right now — please email{' '}
                          <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                            {site.email}
                          </a>
                          .
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-70">
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
