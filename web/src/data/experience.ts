import type { ExperienceItem } from './types'

export const experience: ExperienceItem[] = [
  {
    role: 'Back End Developer',
    company: 'PT. Andalan Fluid Sistem',
    period: 'Feb 2024 – Present',
    bullets: [
      'Build and maintain modules of the company ERP in Laravel, including leave management, asset tracking, production dashboards and payment workflows.',
      'Own features end to end, from database and API to React screens, working with other developers and the business team.',
      'Troubleshoot and tune slow endpoints; moving large collections from transform to each cut memory use by up to ~30%.',
    ],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Freelance',
    period: 'Jun 2023 – Present',
    bullets: [
      'Designed, built and shipped more than 5 custom web applications end to end, with Laravel on the back end and Bootstrap or Tailwind on the front end.',
      'Applied web security basics: input validation and sanitisation, encryption and user authentication.',
      'Built dynamic applications for client requirements, including content management systems and interactive features.',
    ],
  },
]
