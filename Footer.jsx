import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedinIn, faTelegram } from '@fortawesome/free-brands-svg-icons';
import { Mail } from 'lucide-react';
import { site } from '../data/site';

const socials = [
  { label: 'GitHub', href: site.socials.github.url, icon: <FontAwesomeIcon icon={faGithub} /> },
  { label: 'LinkedIn', href: site.socials.linkedin.url, icon: <FontAwesomeIcon icon={faLinkedinIn} /> },
  { label: 'Telegram', href: site.socials.telegram.url, icon: <FontAwesomeIcon icon={faTelegram} /> },
  { label: 'Email', href: `mailto:${site.email}`, icon: <Mail className="h-4 w-4" /> },
];

export default function Footer() {
  return (
    <footer className="border-t bg-bg-alt border-hairline">
      <div className="container-site flex flex-col items-center gap-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-sm font-bold text-ink">
            {site.name}
            <span className="text-violet">.</span>
          </p>
          <p className="mt-1 text-xs text-subtle">
            © {new Date().getFullYear()} · {site.role}
          </p>
        </div>

        <ul className="flex gap-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={s.label}
                className="icon-btn"
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
