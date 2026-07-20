import useInView from '../../hooks/useInView'

/**
 * Wraps children in a scroll-reveal fade-up. The ref is attached to the real
 * DOM element being observed. `delay` staggers children (in ms).
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
  ...rest
}) {
  const { ref, inView } = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
