import Button from '../ui/Button'
import { waLink } from '../../data/site'

export default function CTABand({
  eyebrow = 'Ready when you are',
  title = 'Start Your Journey Today',
  subtitle = 'Book a free consultation with our Shanghai-based team and take the first step toward your future abroad.',
  buttonLabel = 'Start Your Application',
  message = 'Hello Travia! I would like to start my application. Please guide me.',
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-highlight px-6 py-14 text-center md:px-16 md:py-20">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-cta/20 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <p className="font-jakarta text-sm font-semibold uppercase tracking-widest text-secondary">
              {eyebrow}
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-jakarta text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-inter text-base leading-relaxed text-white/80 md:text-lg">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={waLink(message)} size="lg" icon="fa-brands fa-whatsapp">
                {buttonLabel}
              </Button>
              <Button to="/assessment" variant="light" size="lg">
                Free Eligibility Check
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
