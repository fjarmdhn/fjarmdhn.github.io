export interface CaseStudy {
  id: string
  title: string
  intro: string
  stack: string[]
  screenshots?: { src: string; alt: string; caption: string }[]
  sections: {
    heading: string
    text?: string
    flow?: string[]
    bullets?: string[]
    cards?: { title: string; text: string }[]
  }[]
}

// Public page: no customer names, internal figures or screenshots with company data.
export const caseStudies: CaseStudy[] = [
  {
    id: 'saas-pos',
    title: 'SaaS POS',
    intro:
      'A multi-tenant point-of-sale for service businesses that do not have a cashier system yet, such as barbershops, salons and spas. I build it on my own, and it is still in development.',
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Sanctum'],
    screenshots: [
      {
        src: '/images/saas-pos-cashier.webp',
        alt: 'Cashier screen with two items in the order',
        caption: 'Cashier: services and products, pay now or later. The interface is in Indonesian; all data is demo data.',
      },
      {
        src: '/images/saas-pos-queue.webp',
        alt: 'Queue board with waiting and in-service customers',
        caption: 'Queue board: who is waiting, who is being served and by whom.',
      },
    ],
    sections: [
      {
        heading: 'The problem',
        text: 'Many small businesses have no POS, so queues, cash, staff commissions and shift closing are hard to keep track of, especially across more than one branch.',
      },
      {
        heading: 'My role',
        text: 'Solo developer: product rules, database design, REST API, web front end and documentation.',
      },
      {
        heading: 'How a sale flows',
        text: 'Customers can pay first, or join the queue and pay when the service is done:',
        flow: ['Open shift', 'Order', 'Service', 'Payment', 'Staff commission', 'Close shift'],
      },
      {
        heading: 'What is built',
        cards: [
          { title: 'Cashier and queue', text: 'Pay first or pay later, split payments with change, and static QR payment.' },
          { title: 'Shifts and cash', text: 'One open shift per branch, cash in and out, drawer handover and closing with a difference note.' },
          { title: 'Commissions', text: 'Locked when a sale is paid, split between staff, then paid out with cash advances deducted.' },
          { title: 'Approvals', text: 'Voids and extra discounts need an authorised person, by PIN or from their own device.' },
          { title: 'Customers', text: 'Public online booking, promotions and a loyalty stamp page without an account.' },
          { title: 'Owner tools', text: 'Branches, catalogue, product stock, sales reports and audit log.' },
          { title: 'Platform', text: 'Subscription plans, invoices, payment proof verification and tenant management.' },
        ],
      },
      {
        heading: 'Technical decisions',
        bullets: [
          'One shared database with a tenant column, without a subdomain or database per customer, which keeps hosting and maintenance simple.',
          'A global query scope limits every tenant-owned model to the active business, and creating a record without a tenant is refused.',
          'The tenant comes from the signed-in account, never from the request. The branch is sent as a header and checked against the user’s roles in that branch.',
          'Platform staff can view a tenant for support but cannot change its data, and each entry is written to an audit log.',
          'Item names, prices and commission rules are copied onto each sale, so later changes do not rewrite history.',
          'Transactions are never deleted: a void records the refund and cancels the commission.',
        ],
      },
      {
        heading: 'Problems I solved',
        cards: [
          { title: 'Payment sent twice', text: 'Each payment carries a client ID, so a resend after a network drop is answered as a duplicate.' },
          { title: 'Payout against void', text: 'Both lock the same commission rows, so they run one after the other.' },
          { title: 'Late data after closing', text: 'It is recorded as an adjustment, and the counted difference of the shift is never overwritten.' },
          { title: 'Guessing a PIN', text: 'Failed attempts are audited and lock the PIN for a while.' },
        ],
      },
      {
        heading: 'Status',
        text: 'Not released yet. Still to come: offline mode in the web app, receipt printing and the next phases of product stock.',
      },
    ],
  },
]
