import PageHero from '../components/ui/PageHero'
import AssessmentWizard from '../components/sections/AssessmentWizard'

const perks = [
  { icon: 'fa-solid fa-bolt', text: 'Takes under 2 minutes' },
  { icon: 'fa-solid fa-lock', text: 'Free & no obligation' },
  { icon: 'fa-solid fa-comments', text: 'Personalised WhatsApp reply' },
]

export default function Assessment() {
  return (
    <>
      <PageHero
        eyebrow="Free Eligibility Check"
        title="Find Out Where You Can Study"
        subtitle="Answer a few quick questions and our team will assess your eligibility and recommend the best options for you."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-center gap-6">
            {perks.map((p) => (
              <span key={p.text} className="flex items-center gap-2 font-inter text-sm font-medium text-ink/70">
                <i className={`${p.icon} text-cta`} aria-hidden="true" />
                {p.text}
              </span>
            ))}
          </div>
          <AssessmentWizard />
        </div>
      </section>
    </>
  )
}
