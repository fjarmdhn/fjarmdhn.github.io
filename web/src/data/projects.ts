import type { Project } from './types'

// All featured projects are private/no-link until Fajar confirms what can be public.
export const projects: Project[] = [
  {
    id: 'erp',
    title: 'ERP',
    status: 'private',
    summary:
      'Internal ERP for an industrial company, rebuilt from a legacy codebase: work orders, delivery orders, invoices, approvals, leave and asset tracking. Tuning large API responses cut memory use by up to ~30%.',
    role: 'Backend-first, full-stack: Laravel modules, APIs and the React screens.',
    stack: ['Laravel', 'PHP', 'React', 'REST API'],
  },
  {
    id: 'cms',
    title: 'CMS',
    status: 'private',
    summary:
      'Cylinder Management System: tracks assets, warehouses, movements, repairs, condition inspections and hour meters, with roles, permissions and reports.',
    role: 'Backend API and React frontend.',
    stack: ['Laravel', 'React', 'TypeScript', 'Tailwind CSS', 'React Query'],
  },
  {
    id: 'saas-pos',
    title: 'SaaS POS',
    status: 'private',
    summary:
      'Multi-tenant point-of-sale for service businesses such as barbershops: queues, staff commissions, shift closing, multiple branches and subscription billing.',
    role: 'Backend API and React frontend.',
    stack: ['Laravel', 'React', 'TypeScript', 'Tailwind CSS', 'React Query'],
  },
  {
    id: 'afs-manufacture',
    title: 'AFS Manufacture',
    status: 'private',
    summary:
      'Backend CMS and REST API for a manufacturing company-profile website, with an admin panel for content and a product-request flow that emails enquiries.',
    role: 'Backend and admin panel.',
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'Alpine.js'],
  },
  {
    id: 'bumi-paseban',
    title: 'Bumi Paseban',
    status: 'archived',
    summary: 'Company-profile website for Bumi Paseban.', // TODO(fajar): add a 1-line detail if wanted
    role: 'Built the website.',
    stack: ['Laravel'],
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
    image: '/images/serviceac.webp',
  },
  {
    id: 'pengaduan',
    title: 'Pengaduan',
    status: 'archived',
    summary: 'Public complaints website with separate dashboards for citizens, officers and admins. Built as a vocational school competency project.',
    role: 'Solo developer.',
    stack: ['CodeIgniter', 'Bootstrap', 'MySQL'],
    image: '/images/pengaduan.webp',
  },
  {
    id: 'web-profile',
    title: 'Web Profile',
    status: 'archived',
    summary: 'UI/UX design of a personal portfolio website, from layout and colours to every page state.',
    role: 'Designer.',
    stack: ['Figma'],
    image: '/images/webprofil.webp',
  },
]
