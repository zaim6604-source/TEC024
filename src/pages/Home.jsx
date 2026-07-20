import { useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Carousel from '../components/ui/Carousel'
import ServiceCard from '../components/sections/ServiceCard'
import DestinationCard from '../components/sections/DestinationCard'
import TestimonialCard from '../components/sections/TestimonialCard'
import ServiceModal from '../components/sections/ServiceModal'
import TestimonialModal from '../components/sections/TestimonialModal'
import CTABand from '../components/sections/CTABand'
import { services } from '../data/services'
import { destinations } from '../data/destinations'
import { testimonials } from '../data/testimonials'
import { insights } from '../data/insights'
import SmartImage from '../components/ui/SmartImage'

const whyCards = [
  {
    icon: 'fa-solid fa-location-dot',
    title: 'Shanghai Ground Presence',
    text: 'A real team on the ground in China — not just an office abroad. We help you from application to arrival and beyond.',
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Registered & Trusted',
    text: 'A registered private limited company in Pakistan with transparent, honest guidance at every step.',
  },
  {
    icon: 'fa-solid fa-hand-holding-dollar',
    title: 'Scholarship Guidance',
    text: 'We target the CSC and university scholarships you actually qualify for to cut your study costs.',
  },
  {
    icon: 'fa-solid fa-passport',
    title: 'End-to-End Visa Support',
    text: 'From documents to interview prep, we guide your student visa application to a confident submission.',
  },
]

const processSteps = [
  { n: 1, title: 'Free Consultation', text: 'We understand your goals, grades and budget.' },
  { n: 2, title: 'University & Course Selection', text: 'We shortlist the best-fit universities and programs.' },
  { n: 3, title: 'Application & Documents', text: 'We prepare and submit flawless applications on time.' },
  { n: 4, title: 'Admission & Visa', text: 'We secure your offer and guide your visa process.' },
  { n: 5, title: 'Pre-Departure & Arrival Support', text: 'We prepare you to travel and settle in smoothly.' },
]

export default function Home() {
  const [activeService, setActiveService] = useState(null)
  const [activeTestimonial, setActiveTestimonial] = useState(null)

  const featured = ['china', 'malaysia', 'turkey', 'uk']
    .map((slug) => destinations.find((d) => d.slug === slug))
    .filter(Boolean)

  return (
    <>
      <Hero />
      <TrustBar />

      {/* Why Travia */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Travia"
            title="A Consultancy That Puts Your Future First"
            subtitle="With roots in Shanghai and a registered office in Pakistan, we deliver the level of service students truly deserve."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-accent/50 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-jakarta text-lg font-extrabold text-primary">{card.title}</h3>
                  <p className="mt-2 font-inter text-sm leading-relaxed text-ink/70">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Everything You Need, Under One Roof"
            subtitle="From choosing the right university to settling into life abroad, we support the whole journey."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 100}>
                <ServiceCard service={service} onOpen={setActiveService} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/services" variant="outline">
              View all services
            </Button>
          </div>
        </div>
      </section>

      {/* Featured destinations */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Destinations"
            title="Study in China & Around the World"
            subtitle="Our flagship destination is China — but we open doors across Asia, Europe and beyond."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 4) * 100}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/destinations" variant="outline">
              See all destinations
            </Button>
          </div>
        </div>
      </section>

      {/* Process — angled band */}
      <section className="relative overflow-hidden">
        <div className="-skew-y-2 bg-highlight">
          <div className="skew-y-2 py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="How It Works"
                title="Your Journey in Five Simple Steps"
                subtitle="A clear, guided path from first conversation to your first day on campus."
                light
              />
              <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {processSteps.map((step, i) => (
                  <Reveal key={step.n} delay={i * 100}>
                    <div className="h-full rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cta font-jakarta text-lg font-extrabold text-white">
                        {step.n}
                      </span>
                      <h3 className="mt-4 font-jakarta text-base font-extrabold text-white">{step.title}</h3>
                      <p className="mt-2 font-inter text-sm leading-relaxed text-white/70">{step.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Student Stories"
            title="Trusted by Students Like You"
            subtitle="Real journeys from students we've placed into universities in China and beyond."
          />
          <div className="mt-14">
            <Carousel>
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} onOpen={setActiveTestimonial} />
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      {/* Insights teaser */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Insights & Guides"
            title="Learn Before You Leap"
            subtitle="Practical guides on studying in China, scholarships, visas and more."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {insights.slice(0, 3).map((article, i) => (
              <Reveal key={article.slug} delay={i * 100}>
                <Link
                  to={`/insights/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-accent/50 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <SmartImage
                      src={article.cover}
                      alt={article.title}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {article.topic}
                    </span>
                    <h3 className="mt-3 font-jakarta text-lg font-extrabold leading-snug text-primary">
                      {article.title}
                    </h3>
                    <p className="mt-2 flex-1 font-inter text-sm leading-relaxed text-ink/70 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 font-jakarta text-sm font-semibold text-cta">
                      Read guide
                      <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/insights" variant="outline">
              Read all insights
            </Button>
          </div>
        </div>
      </section>

      <CTABand />

      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
      <TestimonialModal testimonial={activeTestimonial} onClose={() => setActiveTestimonial(null)} />
    </>
  )
}
