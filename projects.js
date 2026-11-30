// Project data for the Projects section.
//
// Only facts that existed on the previous version of the site are filled in.
// Anything left as null / [] is simply hidden on the card — fill it in when ready:
//
//   summary    – "What it is": one or two sentences
//   role       – "What I built": your part in the project (left empty until you supply it)
//   details    – bullet points shown in the "View details" modal
//   tech       – technologies actually used
//   image      – screenshot path in /public, e.g. '/projects/hotel-booking.webp'
//   liveUrl    – live demo link
//   githubUrl  – link to the project's own repository
//   featured   – true gives the project a large, highlighted card
//   icon       – lucide-react icon name used on the placeholder cover

export const projects = [
  {
    id: 'event-planning',
    title: 'Event Planning Website',
    type: 'Website',
    summary:
      'A website for Hulem Events, an event planning company in Addis Ababa — presenting its services, planning process and featured events, with a clear path to book a consultation.',
    role: null,
    details: [
      'Services overview: social impact events, live entertainment and cultural celebrations',
      'Step-by-step planning process section',
      'Featured events with photo galleries',
      'Consultation call-to-action, contact details and social links',
    ],
    tech: [],
    image: null,
    liveUrl: 'https://hulem-events-website.vercel.app/',
    githubUrl: null,
    featured: true,
    icon: 'CalendarHeart',
  },
  {
    id: 'smart-campus',
    title: 'Smart Campus Management System',
    type: 'Mobile app',
    summary:
      'A mobile app for campus event management, notifications and real-time analytics, built to improve the student experience.',
    role: null,
    details: ['Campus event management', 'Notifications for students', 'Real-time analytics'],
    tech: ['React Native', 'Node.js', 'Express', 'MongoDB'],
    image: null,
    liveUrl: null,
    githubUrl: null,
    featured: false,
    icon: 'School',
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy Management System',
    type: 'Web application',
    summary:
      'A system for tracking medicine stock, sales and expiration dates to streamline day-to-day pharmacy operations.',
    role: null,
    details: ['Medicine stock tracking', 'Sales records', 'Expiration date monitoring'],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Thymeleaf'],
    image: null,
    liveUrl: null,
    githubUrl: null,
    featured: false,
    icon: 'Pill',
  },
  {
    id: 'e-learning',
    title: 'E-Learning Platform',
    type: null,
    summary: null,
    role: null,
    details: [],
    tech: [],
    image: null,
    liveUrl: null,
    githubUrl: null,
    featured: false,
    icon: 'BookOpen',
  },
  {
    id: 'hotel-booking',
    title: 'Hotel Booking System',
    type: null,
    summary: null,
    role: null,
    details: [],
    tech: [],
    image: null,
    liveUrl: null,
    githubUrl: null,
    featured: false,
    icon: 'BedDouble',
  },
  {
    id: 'inventory',
    title: 'Inventory Management System',
    type: null,
    summary: null,
    role: null,
    details: [],
    tech: [],
    image: null,
    liveUrl: null,
    githubUrl: null,
    featured: false,
    icon: 'Boxes',
  },
  {
    id: 'lewegen',
    title: 'Lewegen Trading PLC Website',
    type: 'Website',
    summary: null,
    role: null,
    details: [],
    tech: [],
    image: null,
    liveUrl: 'https://lewegen-trading-plc.vercel.app/',
    githubUrl: null,
    featured: false,
    icon: 'Globe',
  },
];
