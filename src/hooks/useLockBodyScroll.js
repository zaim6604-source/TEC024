import { useLayoutEffect } from 'react'

/**
 * Lock body scroll while `locked` is true, restoring the original value on cleanup.
 */
export default function useLockBodyScroll(locked = false) {
  useLayoutEffect(() => {
    if (!locked) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [locked])
}
