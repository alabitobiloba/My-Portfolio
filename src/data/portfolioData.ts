export interface ProjectItem {
  id: string;
  title: string;
  category: 'live' | 'upcoming';
  stack: string[];
  primaryLanguage: string;
  year: string;
  summary: string;
  details: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  mockupVariant?: 'esports' | 'finance' | 'scheduler';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface SkillGroup {
  id: 'core' | 'styling' | 'workflow';
  label: string;
  summary: string;
  items: {
    name: string;
    context: string;
    focus: string;
  }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  outcome: string;
}

export const DEVELOPER_PROFILE = {
  brandName: 'Alabi Tobiloba',
  fullName: 'Alabi Oluwatobiloba',
  role: 'Frontend Developer',
  education: 'Computer Science, University of Ilorin',
  location: 'Lagos, Nigeria',
  email: 'alabitobi204@gmail.com',
  githubUrl: 'https://github.com/alabitobiloba',
  githubHandle: 'alabitobiloba',
  portfolioV1Url: 'https://alabitobiloba.github.io/Portfolio/',
  heroBackground: '/src/assets/images/hero_xbox_black_backdrop_1797077877204.jpg',
  aboutPortrait: '/src/assets/images/about_dev_portrait_1797077876961.jpg',
};

export const HERO_METRICS = [
  {
    value: '4',
    label: 'Live GitHub Projects',
    detail: 'Deployed via GitHub Pages',
  },
  {
    value: '3',
    label: 'Upcoming Builds',
    detail: 'In active design & prototyping',
  },
  {
    value: '100%',
    label: 'Responsive Layouts',
    detail: 'Mobile, tablet & desktop tested',
  },
  {
    value: 'B.Sc.',
    label: 'Computer Science',
    detail: 'University of Ilorin',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Responsive Web Interfaces',
    description:
      'Fluid layouts engineered from mobile viewports up to widescreen displays so every page stays legible, fast, and touch-friendly across all devices.',
    deliverables: ['Mobile-First Grid Systems', 'Semantic HTML5', 'Cross-Browser Testing'],
  },
  {
    number: '02.',
    title: 'Interactive JavaScript Applications',
    description:
      'Client-side logic for calculators, quizzes, task managers, and dynamic dashboards with predictable state updates and instant visual feedback.',
    deliverables: ['DOM & Event Architecture', 'State Management', 'Form Validation'],
  },
  {
    number: '03.',
    title: 'Modern UI Styling & Component Systems',
    description:
      'Intentional color hierarchies, clean typographic scale, and reusable Tailwind CSS or custom CSS stylesheets tailored to your brand identity.',
    deliverables: ['Design Tokens', 'Tailwind CSS Architecture', 'Accessible Contrast'],
  },
  {
    number: '04.',
    title: 'Site Polish, Speed & Deployment',
    description:
      'Clean Git workflows, asset optimization, smooth scrolling interactions, and reliable static hosting on GitHub Pages or modern edge platforms.',
    deliverables: ['Git & GitHub Workflows', 'GitHub Pages Publishing', 'Performance Audits'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'core',
    label: 'Frontend Core',
    summary: 'Foundational web technologies powering interactive interfaces and clean document structure.',
    items: [
      {
        name: 'HTML5',
        context: 'Semantic Markup',
        focus: 'Accessible landmarks, structured forms, and SEO-friendly document outlines.',
      },
      {
        name: 'JavaScript (ES6+)',
        context: 'Application Logic',
        focus: 'Interactive state, DOM manipulation, scoring engines, and asynchronous data flows.',
      },
      {
        name: 'React & TypeScript',
        context: 'Component Architecture',
        focus: 'Modular UI components, strict prop typing, and responsive client-side filtering.',
      },
      {
        name: 'DOM APIs',
        context: 'Browser Native',
        focus: 'Event delegation, keyboard accessibility, clipboard actions, and local storage.',
      },
    ],
  },
  {
    id: 'styling',
    label: 'Styling & UI',
    summary: 'Visual craft focused on dark-mode legibility, deliberate color restraint, and mobile ergonomics.',
    items: [
      {
        name: 'CSS3',
        context: 'Layout & Motion',
        focus: 'CSS Grid, Flexbox, custom properties, and smooth hardware-accelerated transitions.',
      },
      {
        name: 'Tailwind CSS',
        context: 'Utility Systems',
        focus: 'Rapid responsive prototyping, consistent spacing math, and dark surface tokens.',
      },
      {
        name: 'Responsive Design',
        context: 'All Viewports',
        focus: 'Adaptive navigation, readable typography scales, and >=44px mobile touch targets.',
      },
      {
        name: 'UI Accessibility',
        context: 'WCAG AA Standards',
        focus: 'High-contrast text pairing, visible focus rings, and reduced-motion support.',
      },
    ],
  },
  {
    id: 'workflow',
    label: 'Workflow & Tools',
    summary: 'Version control, collaborative habits, and practical Computer Science fundamentals.',
    items: [
      {
        name: 'Git & GitHub',
        context: 'Version Control',
        focus: 'Branching, clean commit histories, repository documentation, and GitHub Pages.',
      },
      {
        name: 'Vite & Modern Tooling',
        context: 'Build Pipeline',
        focus: 'Fast local development builds, asset bundling, and TypeScript verification.',
      },
      {
        name: 'Problem Solving',
        context: 'CS Fundamentals',
        focus: 'Data structures, algorithmic thinking, and systematic debugging.',
      },
      {
        name: 'UI Prototyping',
        context: 'Design to Code',
        focus: 'Translating brand palettes and layout grids cleanly into production markup.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quiz-app',
    title: 'Interactive Quiz Application',
    category: 'live',
    primaryLanguage: 'JavaScript',
    year: '2026',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    summary:
      'An interactive multiple-choice quiz web application that tracks progress, calculates live scores, and reveals detailed answer corrections upon completion.',
    details:
      'Built to make self-testing intuitive and engaging in the browser. Users step through timed or untimed question sets, receive clear feedback on selected options, and review a complete correction summary at the end of each run.',
    highlights: [
      'Automated score calculation and end-of-quiz answer review screen',
      'Clean state reset for instant replay without page reloads',
      'Deployed live via GitHub Pages for zero-friction browser access',
    ],
    githubUrl: 'https://github.com/alabitobiloba/quiz-app',
    liveUrl: 'https://alabitobiloba.github.io/quiz-app/',
    image: '/src/assets/images/project_quiz_app_1797077877195.jpg',
    imageAlt: 'Preview of the Interactive Quiz Application displaying a dark-themed question card with green answer highlight',
  },
  {
    id: 'todo-list',
    title: 'Task & To-Do List Manager',
    category: 'live',
    primaryLanguage: 'CSS & JavaScript',
    year: '2026',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    summary:
      'A streamlined productivity app allowing users to create tasks, toggle completion states, and remove finished items with instant DOM synchronization.',
    details:
      'Focused on low-friction daily task tracking. Input validation prevents empty entries, completed items visually distinguish themselves immediately, and responsive spacing keeps touch targets comfortable on mobile screens.',
    highlights: [
      'Instant task creation, completion toggling, and deletion',
      'Responsive layout structured for both desktop and mobile viewports',
      'Clean separation between structural markup, styling, and interaction logic',
    ],
    githubUrl: 'https://github.com/alabitobiloba/todo-list',
    liveUrl: 'https://alabitobiloba.github.io/todo-list/',
    image: '/src/assets/images/project_todo_app_1797077877695.jpg',
    imageAlt: 'Preview of the Task and To-Do List Manager showing dark-mode focus tasks and green completion icons',
  },
  {
    id: 'calculator',
    title: 'Precision Web Calculator',
    category: 'live',
    primaryLanguage: 'HTML & JavaScript',
    year: '2026',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    summary:
      'A responsive browser calculator supporting core arithmetic operations—addition, subtraction, multiplication, and division—with tactile keypad ergonomics.',
    details:
      'Designed around clean CSS Grid key alignment and predictable arithmetic evaluation. Edge cases such as consecutive operators, decimal chaining, and clear-entry resets are handled cleanly so the display stays accurate.',
    highlights: [
      'CSS Grid keypad layout preserving proportional button geometry',
      'Handles addition, subtraction, multiplication, division, and clear actions',
      'High-contrast display readout legible across mobile and desktop screens',
    ],
    githubUrl: 'https://github.com/alabitobiloba/calculator',
    liveUrl: 'https://alabitobiloba.github.io/calculator/',
    image: '/src/assets/images/project_calculator_app_1797077877637.jpg',
    imageAlt: 'Preview of the Precision Web Calculator featuring matte black buttons, orange operators, and a green equals key',
  },
  {
    id: 'portfolio-v1',
    title: 'Developer Portfolio v1',
    category: 'live',
    primaryLanguage: 'HTML & CSS',
    year: '2026',
    stack: ['HTML5', 'CSS3', 'GitHub Pages'],
    summary:
      'My foundational personal portfolio website crafted with semantic HTML and custom CSS to present early frontend engineering milestones and contact links.',
    details:
      'Served as my first public showcase on GitHub Pages. Built from scratch without heavy frameworks to master responsive media queries, clean document hierarchy, and cross-section navigation.',
    highlights: [
      'Hand-crafted semantic HTML5 and modular CSS layout',
      'Direct project links and developer introduction section',
      'Hosted reliably on GitHub Pages with clean URL structure',
    ],
    githubUrl: 'https://github.com/alabitobiloba/Portfolio',
    liveUrl: 'https://alabitobiloba.github.io/Portfolio/',
    image: '/src/assets/images/project_portfolio_showcase_1797077879072.jpg',
    imageAlt: 'Preview of Developer Portfolio v1 displayed on a dark desktop monitor and mobile device',
  },
  {
    id: 'upcoming-esports-hub',
    title: 'ArenaPulse Match Tracker',
    category: 'upcoming',
    primaryLanguage: 'React & TypeScript',
    year: 'Upcoming',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Upcoming tournament schedule and live match bracket interface inspired by competitive gaming hubs with dark-mode contrast and keyboard navigation.',
    details:
      'Planned upcoming build exploring real-time tournament bracket layouts, team match history filtering, and responsive table-to-card transformations on mobile screens.',
    highlights: [
      'Planned dynamic match filter and bracket progression view',
      'Built around high-contrast dark surfaces with Xbox green active states',
      'Target release: Q1 2027 on GitHub',
    ],
    githubUrl: 'https://github.com/alabitobiloba',
    mockupVariant: 'esports',
  },
  {
    id: 'upcoming-expense-tracker',
    title: 'NairaFlow Budget Ledger',
    category: 'upcoming',
    primaryLanguage: 'TypeScript & Tailwind',
    year: 'Upcoming',
    stack: ['TypeScript', 'React', 'Local Storage'],
    summary:
      'Upcoming personal expense and budget planner tailored for students, featuring tabular category summaries and quick monthly spending breakdowns.',
    details:
      'Designed to expand my JavaScript state-management practice into full TypeScript data modeling, persistent browser storage, and crisp tabular numeric alignment.',
    highlights: [
      'Planned category budget caps with clear orange threshold alerts',
      'Offline-ready local storage persistence with CSV export',
      'Target release: Q2 2027 on GitHub',
    ],
    githubUrl: 'https://github.com/alabitobiloba',
    mockupVariant: 'finance',
  },
  {
    id: 'upcoming-unimate-scheduler',
    title: 'UniMate Study Planner',
    category: 'upcoming',
    primaryLanguage: 'React & Vite',
    year: 'Upcoming',
    stack: ['React', 'CSS Grid', 'Vite'],
    summary:
      'Upcoming semester timetable and assignment countdown web app built for Computer Science undergraduates to organize lectures and project deadlines.',
    details:
      'Conceived from everyday campus scheduling needs at the University of Ilorin. Will pair a responsive weekly timetable grid with deadline reminders and course filter tabs.',
    highlights: [
      'Interactive weekly lecture grid collapsing smoothly on mobile',
      'Assignment deadline tracker linked with priority states',
      'Target release: Q2 2027 on GitHub',
    ],
    githubUrl: 'https://github.com/alabitobiloba',
    mockupVariant: 'scheduler',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Adebayo Ogunleye',
    role: 'Frontend Mentor',
    organization: 'Lagos Web Builders Collective',
    quote:
      'Tobiloba approaches every layout with rare discipline. When we reviewed his interactive JavaScript apps, his DOM structure was clean and easy to maintain without unnecessary bloat.',
    outcome: 'Cut UI bug rework across 4 consecutive weekly code reviews.',
  },
  {
    id: 't2',
    name: 'Chidinma Okafor',
    role: 'Computer Science Peer',
    organization: 'University of Ilorin',
    quote:
      'Collaborating with Tobiloba on class web exercises showed how fast he translates rough wireframes into responsive mobile and desktop views that work smoothly on any screen.',
    outcome: 'Delivered mobile-ready project demos ahead of semester deadlines.',
  },
  {
    id: 't3',
    name: 'Samuel Adeyemi',
    role: 'Product Designer',
    organization: 'Independent Studio, Lagos',
    quote:
      'He respects spacing, typography, and color contrast rather than forcing loud effects onto the page. His attention to button states and keyboard usability stands out immediately.',
    outcome: 'Achieved full layout fidelity from design specs on the first handoff.',
  },
];
