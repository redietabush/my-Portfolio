// Central place for personal details and links.
// Everything here comes from the existing portfolio — edit freely.

export const site = {
  name: 'Rediet Abayneh',
  initials: 'RA',
  role: 'Frontend & Full-Stack Web Developer',
  location: 'Addis Ababa, Ethiopia',
  email: 'redietabayneh123@gmail.com',

  // Shows the green "Open to opportunities" pill in the hero. Set to false to hide it.
  available: true,
  availabilityText: 'Open to opportunities',

  // Put your CV in /public (e.g. /public/Rediet-Abayneh-CV.pdf) and set the path here.
  // While this is null, the "Download CV" button stays hidden.
  cvUrl: null,

  // Contact form delivery (FormSubmit — same service the site already used).
  formEndpoint: 'https://formsubmit.co/ajax/redietabayneh123@gmail.com',

  socials: {
    github: { label: 'GitHub', handle: 'redietabush', url: 'https://github.com/redietabush' },
    linkedin: {
      label: 'LinkedIn',
      handle: 'Rediet Abayneh',
      url: 'https://www.linkedin.com/in/rediet-abayneh-89b445334',
    },
    telegram: { label: 'Telegram', handle: '@ri1226', url: 'https://t.me/ri1226' },
  },
};

export const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
