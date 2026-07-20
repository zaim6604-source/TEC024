import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Animate a number from 0 to `end` over `duration` ms using an ease-out curve.
 * Only runs when `start` becomes true (typically wired to useInView).
 */
export default function useCountUp(end = 0, { duration = 2000, start = false } = {}) {
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!start || hasRun.current) return
    hasRun.current = true

    if (prefersReducedMotion()) {
      setValue(end)
      return
    }

    const startTime = performance.now()
    const easeOut = (t) => 1 - Math.pow(1 - t, 3)

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      setValue(Math.round(easeOut(progress) * end))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [start, end, duration])

  return value
}
