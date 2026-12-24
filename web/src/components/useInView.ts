import { useEffect, useRef, useState } from 'react'

/**
 * `seen` turns true when the element scrolls into view and false again once it has fully left,
 * so entrance animations replay. `away` is true while it is fully off screen.
 * Without IntersectionObserver (old browsers, jsdom) content is never hidden.
 */
export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined')
  const [away, setAway] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        setAway(!entry.isIntersecting)
        if (!entry.isIntersecting) setSeen(false)
        else if (entry.intersectionRatio >= threshold) setSeen(true)
      },
      { threshold: [0, threshold], rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, seen, away] as const
}
