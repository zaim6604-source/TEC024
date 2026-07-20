import Counter from '../ui/Counter'

const stats = [
  { end: 500, suffix: '+', label: 'Students Placed' },
  { end: 40, suffix: '+', label: 'Partner Universities' },
  { end: 9, suffix: '', label: 'Countries' },
  { end: 8, suffix: '+', label: 'Years of Experience' },
]

export default function TrustBar() {
  return (
    <section className="bg-primary py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <Counter key={s.label} end={s.end} suffix={s.suffix} label={s.label} light />
          ))}
        </div>
      </div>
    </section>
  )
}
