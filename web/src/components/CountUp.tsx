import { useEffect, useState } from 'react'
import { useInView } from './useInView'

const DURATION = 1200

/** Counts a value like "3+" or "~30%" up from zero once visible. Falls back to plain text. */
export function CountUp({ value }: { value: string }) {
  const match = /^(\D*)(\d+)(\D*)$/.exec(value)
  const target = match ? Number(match[2]) : 0
  const canAnimate =
    match !== null &&
    typeof IntersectionObserver !== 'undefined' &&
    !(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches)

  const [ref, seen] = useInView<HTMLSpanElement>(0.6)
  const [n, setN] = useState(canAnimate ? 0 : target)

  useEffect(() => {
    if (!canAnimate || !seen) return
    const start = performance.now()
    let raf = requestAnimationFrame(function tick(now) {
      const p = Math.min(1, (now - start) / DURATION)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    })
    return () => {
      cancelAnimationFrame(raf)
      setN(0)
    }
  }, [canAnimate, seen, target])

  if (!canAnimate || !match) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {match[1]}
        {n}
        {match[3]}
      </span>
    </span>
  )
}
