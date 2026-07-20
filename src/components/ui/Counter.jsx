import useInView from '../../hooks/useInView'
import useCountUp from '../../hooks/useCountUp'

export default function Counter({
  end,
  suffix = '',
  label,
  duration = 2000,
  light = false,
}) {
  const { ref, inView } = useInView({ once: true, threshold: 0.4 })
  const value = useCountUp(end, { duration, start: inView })

  return (
    <div ref={ref} className="text-center">
      <div
        className={`font-jakarta text-4xl font-extrabold tracking-tight md:text-5xl ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {value.toLocaleString()}
        {suffix}
      </div>
      {label && (
        <div
          className={`mt-2 font-inter text-sm font-medium md:text-base ${
            light ? 'text-secondary' : 'text-ink/70'
          }`}
        >
          {label}
        </div>
      )}
    </div>
  )
}
