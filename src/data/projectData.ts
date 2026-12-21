
/* =========================
   Types
========================= */

// Supported project identifiers.
export type ProjectId =
  | 'dentflow'
  | 'theFund'
  | 'mobiPlayStore'

// Available project categories.
export type ProjectCategory =
  | 'clinic'
  | 'platform'
  | 'ecommerce'

// Supported project statuses.
export type ProjectStatus = 'live'

// Available project types.
export type ProjectType =
  | 'personal'
  | 'companyTask'

// Project data structure.
export interface Project {
  id: ProjectId
  image: string
  year: number
  category: ProjectCategory
  status: ProjectStatus
  type: ProjectType
  technologies: readonly string[]
  highlightsCount: number
  liveUrl: string
  githubUrl: string
}

/* =========================
   Projects
========================= */

// Portfolio projects and their metadata.
export const projects = [
  {
    id: 'dentflow',
    image: '/projects/dentflow.png',
    year: 2026,
    category: 'clinic',
    status: 'live',
    type: 'companyTask',
    technologies: [
      'React',
      'TypeScript',
      'React Router',
      'React Hook Form',
      'Yup',
      'i18next',
      'Bootstrap 5',
      'Context API',
      'Firebase Hosting',
    ],
    highlightsCount: 5,
    liveUrl: 'https://dent-flow-ae.web.app/',
    githubUrl: 'https://github.com/mohammed-salloum/DentFlow',
  },
  {
    id: 'theFund',
    image: '/projects/thefund.png',
    year: 2025,
    category: 'platform',
    status: 'live',
    type: 'companyTask',
    technologies: [
      'React',
      'TypeScript',
      'React Router',
      'i18next',
      'Bootstrap 5',
      'Context API',
      'CSS Variables',
      'localStorage',
      'Firebase Hosting',
    ],
    highlightsCount: 5,
    liveUrl: 'https://the-fund-ae.web.app/',
    githubUrl: 'https://github.com/mohammed-salloum/TheFund',
  },
  {
    id: 'mobiPlayStore',
    image: '/projects/mobiplaystore.png',
    year: 2025,
    category: 'ecommerce',
    status: 'live',
    type: 'personal',
    technologies: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'React Router',
      'Node.js',
      'Express.js',
      'React Select',
      'i18next',
      'Bootstrap 5',
      'Google Maps API',
    ],
    highlightsCount: 6,
    liveUrl: 'https://mobiplaystore-syr.web.app/',
    githubUrl: 'https://github.com/mohammed-salloum/MobiPlayStore',
  },
] satisfies Project[]