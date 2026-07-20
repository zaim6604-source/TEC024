import { Navigate, useParams } from 'react-router-dom'
import { destinations, getDestination } from '../data/destinations'
import SmartImage from '../components/ui/SmartImage'
import DestinationCard from '../components/sections/DestinationCard'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { waLink } from '../data/site'

function FactCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-accent/50 bg-white p-5 text-center shadow-sm">
      <i className={`${icon} text-xl text-cta`} aria-hidden="true" />
      <p className="mt-2 font-inter text-xs font-medium uppercase tracking-wide text-ink/50">{label}</p>
      <p className="mt-1 font-jakarta text-sm font-bold text-primary">{value}</p>
    </div>
  )
}

function ChecklistSection({ title, items, icon = 'fa-solid fa-circle-check' }) {
  return (
    <div>
      <h2 className="font-jakarta text-xl font-extrabold text-primary md:text-2xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 font-inter text-ink/80">
            <i className={`${icon} mt-1 text-cta`} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function DestinationDetail() {
  const { slug } = useParams()
  const destination = getDestination(slug)

  if (!destination) return <Navigate to="/destinations" replace />

  const others = destinations.filter((d) => d.slug !== destination.slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-72 overflow-hidden md:h-96">
          <SmartImage
            src={destination.image}
            alt={`${destination.name} landscape`}
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-primary/70" aria-hidden="true" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
                <span aria-hidden="true">{destination.flag}</span> {destination.region}
                {destination.flagship && ' · Flagship'}
              </span>
              <h1 className="mt-4 font-jakarta text-4xl font-extrabold tracking-tight text-white md:text-6xl">
                Study in {destination.name}
              </h1>
              <p className="mt-3 max-w-2xl font-inter text-base leading-relaxed text-white/85 md:text-lg">
                {destination.blurb}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <FactCard icon="fa-solid fa-money-bill-wave" label="Tuition Range" value={destination.tuitionRange} />
            <FactCard icon="fa-solid fa-calendar-days" label="Intakes" value={destination.intakes.join(' · ')} />
            <FactCard icon="fa-solid fa-language" label="IELTS / Entry" value={destination.ielts} />
            <FactCard icon="fa-solid fa-clock" label="Processing Time" value={destination.processingTime} />
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="pb-8">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-10">
            <div>
              <h2 className="font-jakarta text-xl font-extrabold text-primary md:text-2xl">Top Universities</h2>
              <ul className="mt-4 space-y-3">
                {destination.universities.map((u) => (
                  <li key={u} className="flex items-start gap-3 font-inter text-ink/80">
                    <i className="fa-solid fa-building-columns mt-1 text-cta" aria-hidden="true" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-jakarta text-xl font-extrabold text-primary md:text-2xl">Popular Programs</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {destination.programs.map((p) => (
                  <span
                    key={p}
                    className="rounded-full bg-primary/10 px-4 py-2 font-inter text-sm font-medium text-primary"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-accent/50 bg-white p-6 shadow-sm">
              <h2 className="font-jakarta text-lg font-extrabold text-primary">Cost of Living</h2>
              <p className="mt-2 font-inter text-ink/80">{destination.costOfLiving}</p>
            </div>
          </div>

          <div className="space-y-10">
            <ChecklistSection title="Entry Requirements" items={destination.requirements} />
            <ChecklistSection title="Required Documents" items={destination.documents} icon="fa-solid fa-file-lines" />

            <div className="rounded-2xl bg-gradient-to-r from-primary to-highlight p-8 text-center">
              <h2 className="font-jakarta text-xl font-extrabold text-white md:text-2xl">
                Ready to apply to {destination.name}?
              </h2>
              <p className="mt-2 font-inter text-sm text-white/80">
                Talk to our team and get a personalised plan for your application.
              </p>
              <div className="mt-6">
                <Button
                  href={waLink(
                    `Hello Travia! I'm interested in studying in ${destination.name}. Please guide me.`,
                  )}
                  icon="fa-brands fa-whatsapp"
                >
                  Apply for {destination.name}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other destinations */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
            Other Destinations
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((d, i) => (
              <Reveal key={d.slug} delay={i * 100}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
