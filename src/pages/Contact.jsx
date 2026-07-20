import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/sections/ContactForm'
import Accordion from '../components/ui/Accordion'
import { SITE } from '../data/site'
import { faqs } from '../data/faqs'

const infoRows = [
  {
    icon: 'fa-brands fa-whatsapp',
    label: 'WhatsApp',
    value: SITE.whatsappNumber,
    href: SITE.whatsappLink,
    external: true,
  },
  {
    icon: 'fa-solid fa-envelope',
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: 'fa-solid fa-location-dot',
    label: 'Office',
    value: SITE.address.full,
  },
  {
    icon: 'fa-brands fa-facebook-f',
    label: 'Facebook',
    value: 'facebook.com/traviaedu',
    href: SITE.facebook,
    external: true,
  },
]

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your Future"
        subtitle="Reach out on WhatsApp, email or visit our Rawalpindi office. We're Shanghai-based and registered in Pakistan."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Form */}
          <div>
            <SectionHeading eyebrow="Send a Message" title="Get in Touch" align="left" />
            <p className="mt-3 font-inter text-ink/70">
              Fill in the form and we'll open WhatsApp so we can help you right away.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          {/* Info + map */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-accent/50 bg-white p-6 shadow-sm md:p-8">
              <h2 className="font-jakarta text-xl font-extrabold text-primary">Contact Details</h2>
              <ul className="mt-6 space-y-5">
                {infoRows.map((row) => (
                  <li key={row.label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <i className={row.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-inter text-xs font-semibold uppercase tracking-wide text-ink/50">
                        {row.label}
                      </p>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.external ? '_blank' : undefined}
                          rel={row.external ? 'noopener noreferrer' : undefined}
                          className="font-inter text-sm font-medium text-ink transition-colors hover:text-primary"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <p className="font-inter text-sm font-medium text-ink">{row.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-bg p-4 font-inter text-sm text-ink/70">
                <i className="fa-solid fa-earth-asia mr-2 text-cta" aria-hidden="true" />
                Travia is Shanghai-based with an on-the-ground team in China, and registered and
                operating in Pakistan.
              </p>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-accent/60 shadow-sm">
              <iframe
                src={SITE.mapEmbed}
                title="Travia Education Consultants office location on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-12">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  )
}
