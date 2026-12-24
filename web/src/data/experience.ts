import type { ExperienceItem } from './types'

export const experience: ExperienceItem[] = [
  {
    role: 'Back End Developer',
    company: 'PT. Andalan Fluid Sistem',
    period: 'Feb 2024 – Present',
    bullets: [
      'Develop new features and maintain core modules of the company internal ERP and Cylinder Management System (CMS) using Laravel, MySQL and React.',
      'Own features end to end, from database and API to React screens, working with other developers and the business team.',
      'Troubleshoot and tune slow endpoints with Postman and query optimisation; moving large collections from transform to each cut memory use by up to ~30%.',
      'Work in an Agile team using Git and Trello.',
    ],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Freelance',
    period: 'Jun 2023 – Present',
    bullets: [
      'Built web applications end to end with Laravel and React, Tailwind or Bootstrap, including a company-profile website with its CMS, a hotel & resort website, and a multi-tenant SaaS POS (in development).',
      'Applied web security basics: input validation and sanitisation, encryption and user authentication.',
      'Built dynamic applications for client requirements, including content management systems and interactive features.',
    ],
  },
]
