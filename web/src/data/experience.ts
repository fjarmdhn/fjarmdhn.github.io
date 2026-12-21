import type { ExperienceItem } from './types'

export const experience: ExperienceItem[] = [
  {
    role: 'Web Developer',
    company: 'PT. Andalan Fluid Sistem',
    period: 'Feb 2024 – Present',
    bullets: [
      'Build and maintain modules of the company ERP in Laravel, including leave management, asset tracking, production dashboards and payment workflows.',
      'Own features end to end, from database and API to React screens, working with other developers and the business team.',
      'Troubleshoot and tune slow endpoints; moving large collections from transform to each cut memory use by up to ~30%.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Remote / Freelance',
    period: '2021 – 2022',
    bullets: [
      'Built front end and back end for client websites with Laravel and Bootstrap.',
      'Focused on responsive, visually clear pages that perform well.',
    ],
  },
]
