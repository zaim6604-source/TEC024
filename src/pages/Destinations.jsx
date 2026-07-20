import { useMemo, useState } from 'react'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import DestinationCard from '../components/sections/DestinationCard'
import CTABand from '../components/sections/CTABand'
import { destinations, destinationRegions } from '../data/destinations'

export default function Destinations() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(
    () => (filter === 'All' ? destinations : destinations.filter((d) => d.region === filter)),
    [filter],
  )

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Where Will You Study?"
        subtitle="China is our flagship destination, but we open doors across Asia, Europe and beyond. Explore your options."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter chips */}
          <div className="flex flex-wrap justify-center gap-3">
            {destinationRegions.map((region) => (
              <button
                key={region}
                onClick={() => setFilter(region)}
                aria-pressed={filter === region}
                className={`min-h-[44px] rounded-full px-5 py-2 font-jakarta text-sm font-semibold transition-all ${
                  filter === region
                    ? 'bg-primary text-white shadow-sm'
                    : 'border border-accent bg-white text-ink/70 hover:border-primary hover:text-primary'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 100}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center font-inter text-ink/60">
              No destinations found for this region.
            </p>
          )}
        </div>
      </section>

      <CTABand title="Found Your Destination?" subtitle="Let's check your eligibility and start your application today." />
    </>
  )
}
