import type { ReactNode } from 'react'

const base =
  'underline-offset-4 transition-colors hover:text-accent hover:underline dark:hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:focus-visible:outline-accent-dark'

export function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${className}`}>
      {children}
    </a>
  )
}
