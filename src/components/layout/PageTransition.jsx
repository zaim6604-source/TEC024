import { useLocation } from 'react-router-dom'

/**
 * Keyed fade/slide-up on route change. The `key` forces a remount so the
 * entrance animation replays whenever the pathname changes.
 */
export default function PageTransition({ children }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="animate-fade-up">
      {children}
    </div>
  )
}
