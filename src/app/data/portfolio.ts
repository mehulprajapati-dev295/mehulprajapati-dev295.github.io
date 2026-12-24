export const PROFILE = {
  name: 'Mehul Prajapati',
  role: 'Full Stack Developer',
  stack: 'Angular, Node.js, NestJS',
  intro:
    'I build enterprise web applications, from complex Angular front ends to Node.js and NestJS back ends.',
  location: 'Ahmedabad, India',
  email: 'mehul2001prajapati@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mehul-prajapati-51551813/',
  github: 'https://github.com/mehulprajapati-dev295',
  resume: 'Mehul_Prajapati_Resume_2027.pdf',
} as const;

export const NAV_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'demo', label: 'Demo' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT = {
  paragraphs: [
    'Full Stack Developer with 4+ years of experience building enterprise web applications with Angular, TypeScript, Node.js and NestJS.',
    'Built and led a B2B warehouse platform from scratch through to delivery, including client communication. Currently developing customs clearance modules for XEMI, an AI-driven trade management platform.',
  ],
  stats: [
    { value: '4+', label: 'years experience' },
    { value: '5', label: 'major projects' },
    { value: 'Team lead', label: 'on 2 projects' },
  ],
} as const;

export interface Job {
  title: string;
  company: string;
  place: string;
  period: string;
  /** First and last month as YYYY-MM; no end means the job is current. */
  start: string;
  end?: string;
  note?: string;
  points: string[];
}

export const JOBS: Job[] = [
  {
    title: 'Angular Developer',
    company: 'Samcom Technobrains Pvt. Ltd.',
    place: 'Ahmedabad',
    period: '03/2026 – Present',
    start: '2026-03',
    points: [
      'Developing XEMI’s Customs Clearance Module, covering shipments, clearance jobs, licences, notifications and multi-currency duty calculation.',
      'Built AI-driven document workflows (classification, extraction, splitting) and the General Jobs module.',
      'Resolve high-priority production issues through root-cause analysis; contribute to the Django back end (PostgreSQL, Redis).',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Growexx',
    place: 'Ahmedabad',
    period: '12/2025 – 02/2026',
    start: '2025-12',
    end: '2026-02',
    points: [
      'Resolved HRMS defects (React, Node.js, MongoDB) in time tracking, Jira/GitLab integrations and quarterly performance ratings.',
    ],
  },
  {
    title: 'MEAN Stack Developer',
    company: 'iQud Tek LLP',
    place: 'Gandhinagar',
    period: '01/2022 – 11/2025',
    start: '2022-01',
    end: '2025-11',
    note: 'Joined as intern, full-time from 07/2022',
    points: [
      'Delivered four client projects across warehouse management, B2B bidding, business collaboration and data automation (see Projects).',
    ],
  },
];

export type VisualKind = 'documents' | 'warehouse' | 'pipeline' | 'workspace' | 'bids';

export interface Project {
  id: string;
  name: string;
  /** Used where the full name is too long. */
  shortName?: string;
  context?: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  visual: VisualKind;
}

export const PROJECTS: Project[] = [
  {
    id: 'xemi',
    name: 'XEMI, Customs Clearance Module',
    shortName: 'XEMI',
    context: 'Samcom Technobrains',
    role: 'Angular Developer',
    summary: 'AI-driven trade management platform for importers, exporters and customs brokers.',
    highlights: [
      'Customs clearance jobs and multi-currency duty calculation',
      'AI document classification, extraction and splitting',
      'Production support for live users',
    ],
    stack: ['Angular', 'TypeScript', 'Django', 'PostgreSQL', 'Redis'],
    visual: 'documents',
  },
  {
    id: 'smart-stock',
    name: 'Smart-Stock Marketplace',
    shortName: 'Smart-Stock',
    role: 'Team Lead, Full Stack',
    summary:
      'Warehouse management platform and B2B marketplace with product pricing and logo printing. Won through client interviews and built from scratch.',
    highlights: [
      'Led 2 developers and managed client calls and release planning',
      'Microsoft SSO, pricing calculator and logo printing preview',
      'Daily data sync from an external database with Redis, BullQueue and cron jobs',
    ],
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'Knex.js', 'Redis', 'BullQueue'],
    visual: 'warehouse',
  },
  {
    id: 'sync-forge',
    name: 'Sync-Forge',
    role: 'Back-end Developer',
    summary:
      'Automated pipeline that extracts real estate transaction data, generates PDFs through third-party APIs and uploads them to Google Drive.',
    highlights: [
      'Hourly unattended runs with retry and failure handling',
      '55,000+ PDFs delivered in under 3 days',
    ],
    stack: ['Node.js', 'MongoDB', 'Google Drive API'],
    visual: 'pipeline',
  },
  {
    id: 'connect-sphere',
    name: 'Connect-Sphere',
    role: 'Front-end Lead',
    summary:
      'Business and developer collaboration platform with a public website and three connected apps.',
    highlights: [
      'Led Angular development for 1.5+ years',
      'Role, permission and module-access management',
      'In-browser code workspace with project and branch setup, file explorer and editor',
    ],
    stack: ['Angular', 'Bootstrap', 'Ace Editor'],
    visual: 'workspace',
  },
  {
    id: 'tender-quota',
    name: 'Tender-Quota',
    role: 'Angular Developer',
    summary: 'B2B tender bidding platform connecting buyers and suppliers.',
    highlights: ['Started as an intern', 'Built features and resolved Jira tickets'],
    stack: ['Angular', 'Bootstrap'],
    visual: 'bids',
  },
];

export const CORE_SKILLS = ['Angular', 'TypeScript', 'Node.js', 'NestJS'];

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Angular Material',
      'NG-ZORRO',
      'Nebular',
    ],
  },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express.js', 'Django', 'REST APIs'] },
  {
    group: 'Databases & Queues',
    items: ['PostgreSQL', 'MongoDB', 'Knex.js', 'Redis', 'BullQueue', 'Cron Jobs'],
  },
  {
    group: 'Integrations',
    items: ['AWS S3', 'Google Drive API', 'OAuth', 'Microsoft SSO', 'JWT'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'GitLab', 'Jira', 'Asana', 'Claude (AI-assisted development)'],
  },
  {
    group: 'Practices',
    items: ['Agile/Scrum', 'Code Review', 'Team Leadership', 'Client Communication'],
  },
];

export const EDUCATION = [
  {
    degree: 'MBA in IT (Online)',
    school: 'DY Patil University, Pune',
    period: '2023 – 2025',
    grade: 'CGPA 8.76',
  },
  {
    degree: 'B.Tech in Computer Science',
    school: 'Rashtriya Raksha University, Gandhinagar',
    period: '2018 – 2022',
    grade: 'GPA 8.46',
  },
] as const;
