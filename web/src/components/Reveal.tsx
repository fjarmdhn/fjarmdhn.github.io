import type { ReactNode } from 'react'
import { useInView } from './useInView'

interface RevealProps {
  children: ReactNode
  /** Stagger offset in ms. */
  delay?: number
  className?: string
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal ${seen ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
