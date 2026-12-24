import type { ReactNode } from 'react'
import { useInView } from './useInView'

interface RevealProps {
  children: ReactNode
  /** Stagger offset in ms. */
  delay?: number
  /** Where it enters from. */
  from?: 'up' | 'left' | 'right' | 'zoom'
  className?: string
}

/** Fades and lifts its children into place each time they scroll into view. */
export function Reveal({ children, delay = 0, from = 'up', className = '' }: RevealProps) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      data-from={from}
      className={`reveal ${seen ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
