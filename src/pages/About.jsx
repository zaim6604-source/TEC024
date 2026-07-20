import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Tabs from '../components/ui/Tabs'
import Lightbox from '../components/ui/Lightbox'
import TrustBar from '../components/sections/TrustBar'
import CTABand from '../components/sections/CTABand'
import SmartImage from '../components/ui/SmartImage'
import teamImg from '../assets/images/team.jpg'
import consultationImg from '../assets/images/consultation.jpg'
import campusImg from '../assets/images/campus-china.jpg'
import classroomImg from '../assets/images/classroom.jpg'
import graduationImg from '../assets/images/graduation.jpg'
import studentsImg from '../assets/images/students.jpg'
import chinaImg from '../assets/images/china.jpg'

const gallery = [
  { src: campusImg, alt: 'Chinese university campus' },
  { src: classroomImg, alt: 'Students in a classroom' },
  { src: graduationImg, alt: 'Graduation celebration' },
  { src: studentsImg, alt: 'Students studying together' },
  { src: consultationImg, alt: 'A consultation meeting' },
  { src: chinaImg, alt: 'Shanghai skyline' },
]

const values = [
  { icon: 'fa-solid fa-handshake-angle', title: 'Student-First', text: 'Your goals drive every recommendation we make — never commissions.' },
  { icon: 'fa-solid fa-eye', title: 'Transparency', text: 'Honest advice on costs, requirements and realistic outcomes.' },
  { icon: 'fa-solid fa-earth-asia', title: 'On-the-Ground', text: 'A real presence in Shanghai to support you before and after arrival.' },
  { icon: 'fa-solid fa-medal', title: 'Excellence', text: 'The level of service and care that students genuinely deserve.' },
]

const tabs = [
  {
    label: 'Our Approach',
    content: (
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h3 className="font-jakarta text-2xl font-extrabold text-primary">A personalised, honest path</h3>
          <p className="mt-4 font-inter leading-relaxed text-ink/80">
            We start by understanding you — your grades, budget and ambitions — before recommending
            anything. From there we build a clear, step-by-step plan and stay beside you through
            application, visa, travel and arrival. No pressure, no false promises: just guidance you
            can trust.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-sm">
          <SmartImage src={consultationImg} alt="A student consultation meeting" className="aspect-[4/3] w-full" />
        </div>
      </div>
    ),
  },
  {
    label: 'Why Travia',
    content: (
      <div>
        <h3 className="font-jakarta text-2xl font-extrabold text-primary">What makes us different</h3>
        <ul className="mt-4 space-y-3">
          {[
            'A genuine team on the ground in Shanghai, not just an agent abroad.',
            'A registered private limited company operating in Pakistan.',
            'Scholarship-first thinking to reduce your study costs.',
            'End-to-end support — from first consultation to your first day on campus.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 font-inter text-ink/80">
              <i className="fa-solid fa-circle-check mt-1 text-cta" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    label: 'Our Presence',
    content: (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-accent/60 bg-white p-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
            <i className="fa-solid fa-city" aria-hidden="true" />
          </span>
          <h4 className="mt-4 font-jakarta text-lg font-extrabold text-primary">Shanghai, China</h4>
          <p className="mt-2 font-inter text-sm leading-relaxed text-ink/70">
            Our on-the-ground base, coordinating with universities and supporting students after
            they arrive in China.
          </p>
        </div>
        <div className="rounded-2xl border border-accent/60 bg-white p-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
            <i className="fa-solid fa-building" aria-hidden="true" />
          </span>
          <h4 className="mt-4 font-jakarta text-lg font-extrabold text-primary">Rawalpindi, Pakistan</h4>
          <p className="mt-2 font-inter text-sm leading-relaxed text-ink/70">
            Our registered office at Gold Point Mall, where students meet our counsellors and begin
            their journey.
          </p>
        </div>
      </div>
    ),
  },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Travia"
        title="Built for Students' Bright Futures"
        subtitle="A Shanghai-based, Pakistan-registered education consultancy delivering the service students deserve."
      />

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="overflow-hidden rounded-3xl shadow-xl">
            <SmartImage src={teamImg} alt="The Travia team" className="aspect-[4/3] w-full" />
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Our Story"
              title="Guiding Students From Pakistan to the World"
              align="left"
            />
            <div className="mt-6 space-y-4 font-inter leading-relaxed text-ink/80">
              <p>
                Travia Education Consultants (Private) Limited was founded to work for students'
                bright futures. With our base in Shanghai and a registered office in Rawalpindi, we
                bridge the gap between ambitious Pakistani students and world-class universities —
                with China at the heart of what we do.
              </p>
              <p>
                Being on the ground in China means we don't just send you off with an offer letter.
                We help you settle, register and thrive — long after you arrive. It's the level of
                service and care every student deserves.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get to Know Us"
            title="How We Work & Where We Are"
          />
          <div className="mt-12">
            <Tabs tabs={tabs} />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Values" title="What We Stand For" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-accent/50 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary">
                    <i className={v.icon} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-jakarta text-lg font-extrabold text-primary">{v.title}</h3>
                  <p className="mt-2 font-inter text-sm leading-relaxed text-ink/70">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Gallery"
            title="Life With Travia"
            subtitle="Campuses, classrooms and the students we've helped along the way."
          />
          <div className="mt-12">
            <Lightbox images={gallery} />
          </div>
        </div>
      </section>

      <TrustBar />
      <CTABand title="Let's Plan Your Future Together" />
    </>
  )
}
