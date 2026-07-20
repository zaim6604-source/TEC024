import PillBadge from './PillBadge'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <div className={align === 'center' ? 'flex justify-center' : ''}>
          <PillBadge className={light ? 'bg-white/15 text-white' : ''}>
            {eyebrow}
          </PillBadge>
        </div>
      )}
      <h2
        className={`mt-4 font-jakarta text-3xl font-extrabold tracking-tight md:text-5xl ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 font-inter text-base leading-relaxed md:text-lg ${
            light ? 'text-white/80' : 'text-ink/70'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
