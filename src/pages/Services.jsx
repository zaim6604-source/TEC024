import { useState } from 'react'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import ServiceCard from '../components/sections/ServiceCard'
import ServiceModal from '../components/sections/ServiceModal'
import CTABand from '../components/sections/CTABand'
import { services } from '../data/services'

export default function Services() {
  const [activeService, setActiveService] = useState(null)

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="End-to-End Study Abroad Support"
        subtitle="Every service you need to get from your first question to your first day on campus — with our team beside you the whole way."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 100}>
                <ServiceCard service={service} onOpen={setActiveService} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Not Sure Which Service You Need?" subtitle="Book a free consultation and we'll map out exactly how we can help you." buttonLabel="Book a Free Consultation" />

      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
    </>
  )
}
