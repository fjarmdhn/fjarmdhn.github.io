import type { Project } from './types'

// Featured projects are private/no-link until Fajar confirms what can be public.
export const projects: Project[] = [
  {
    id: 'erp',
    title: 'ERP',
    status: 'private',
    summary:
      'Internal ERP for an industrial company, built from scratch: work orders, delivery orders, invoices, approvals, leave and asset tracking. Tuning large API responses cut memory use by up to ~30%.',
    role: 'Full-stack: Laravel modules, APIs and the React screens.',
    stack: ['Laravel', 'PHP', 'React', 'REST API'],
  },
  {
    id: 'cms',
    title: 'CMS',
    status: 'private',
    summary:
      'Internal web app at the same company: Cylinder Management System, which tracks assets, warehouses, movements, repairs, condition inspections and hour meters, with roles, permissions and reports.',
    role: 'Backend API and React frontend, as part of my job.',
    stack: ['Laravel', 'React', 'TypeScript', 'Tailwind CSS', 'React Query'],
  },
  {
    id: 'saas-pos',
    title: 'SaaS POS',
    status: 'private',
    summary:
      'Multi-tenant point-of-sale for service businesses such as barbershops: queues, staff commissions, shift closing, multiple branches and subscription billing.',
    role: 'Freelance: backend API and React frontend.',
    stack: ['Laravel', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'React Query'],
  },
  {
    id: 'afs-manufacture',
    title: 'AFS Manufacture',
    status: 'private',
    summary:
      'Backend CMS and REST API for a manufacturing company-profile website, with an admin panel for content and a product-request flow that emails enquiries.',
    role: 'Freelance: backend and admin panel.',
    stack: ['Laravel', 'React', 'TypeScript', 'Tailwind CSS'],
  },
]

export const earlierWork: Project[] = [
  {
    id: 'service-ac',
    title: 'Service AC',
    status: 'archived',
    summary: 'Order system where customers book AC repair or maintenance and providers manage and track orders. Built with two teammates.',
    role: 'Developer in a team of three.',
    stack: ['Laravel', 'Bootstrap', 'MySQL'],
  },
  {
    id: 'pengaduan',
    title: 'Pengaduan',
    status: 'archived',
    summary: 'Public complaints website with separate dashboards for citizens, officers and admins. Built as a vocational school competency project.',
    role: 'Solo developer.',
    stack: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    status: 'archived',
    summary: 'Website designs made in Figma: furniture, agency, boarding house, coffee shop and a personal portfolio.',
    role: 'Designer.',
    stack: ['Figma'],
    url: 'https://dribbble.com/fjarmdhn',
  },
  {
    id: 'bumi-paseban',
    title: 'Bumi Paseban',
    status: 'archived',
    summary: 'Company-profile website for Bumi Paseban, a hotel and resort.',
    role: 'Freelance: built the website.',
    stack: ['Laravel', 'Bootstrap'],
  },
]
