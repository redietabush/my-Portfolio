import {
  faHtml5,
  faCss3Alt,
  faJs,
  faReact,
  faNodeJs,
  faPython,
  faGitAlt,
  faGithub,
} from '@fortawesome/free-brands-svg-icons';
import {
  faServer,
  faLeaf,
  faDatabase,
  faCode,
  faCube,
  faPenNib,
  faMobileScreen,
  faWandMagicSparkles,
  faTerminal,
  faBug,
  faGears,
  faLayerGroup,
  faToolbox,
  faStar,
} from '@fortawesome/free-solid-svg-icons';

// No proficiency percentages on purpose — just what I work with.
export const skillGroups = [
  {
    title: 'Frontend',
    blurb: 'Interfaces that are fast, accessible and responsive.',
    icon: faLayerGroup,
        skills: [
      { name: 'HTML', icon: faHtml5 },
      { name: 'CSS', icon: faCss3Alt },
      { name: 'JavaScript', icon: faJs },
      { name: 'React', icon: faReact },
    ],
  },
  {
    title: 'Backend',
    blurb: 'APIs and server logic behind the interface.',
    icon: faServer,
        skills: [
      { name: 'Node.js', icon: faNodeJs },
      { name: 'Express.js', icon: faServer },
      { name: 'Python', icon: faPython },
    ],
  },
  {
    title: 'Databases',
    blurb: 'Storing and modelling application data.',
    icon: faDatabase,
        skills: [
      { name: 'MongoDB', icon: faLeaf },
      { name: 'PostgreSQL', icon: faDatabase },
    ],
  },
  {
    title: 'Tools',
    blurb: 'Everyday workflow and business software.',
    icon: faToolbox,
        skills: [
      { name: 'Git', icon: faGitAlt },
      { name: 'GitHub', icon: faGithub },
      { name: 'VS Code', icon: faCode },
      { name: 'Odoo', icon: faCube },
    ],
  },
  {
    title: 'Additional Skills',
    blurb: 'Design sense and AI-assisted ways of working.',
    icon: faStar,
        skills: [
      { name: 'UI/UX Design', icon: faPenNib },
      { name: 'Responsive Web Design', icon: faMobileScreen },
      { name: 'AI-assisted Development', icon: faWandMagicSparkles },
      { name: 'Prompt Engineering', icon: faTerminal },
      { name: 'AI Debugging', icon: faBug },
      { name: 'Automation', icon: faGears },
    ],
  },
];
