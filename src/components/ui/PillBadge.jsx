export default function PillBadge({ children, className = '', icon }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary ${className}`}
    >
      {icon && <i className={icon} aria-hidden="true" />}
      {children}
    </span>
  )
}
