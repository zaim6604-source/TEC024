import { Link } from 'react-router-dom'
import { SITE } from '../../data/site'
import { destinations } from '../../data/destinations'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/assessment', label: 'Free Assessment' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const topDestinations = destinations.slice(0, 6)

  return (
    <footer className="bg-highlight text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cta text-white">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
              </span>
              <span className="font-jakarta text-lg font-extrabold">TRAVIA</span>
            </div>
            <p className="mt-4 max-w-xs font-inter text-sm leading-relaxed text-white/70">
              A Shanghai-based, Pakistan-registered education consultancy guiding students into
              China's leading universities and beyond.
            </p>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Travia on Facebook"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-cta"
            >
              <i className="fa-brands fa-facebook-f" aria-hidden="true" />
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-jakarta text-sm font-bold uppercase tracking-widest text-secondary">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-inter text-sm text-white/70 transition-colors hover:text-cta"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-jakarta text-sm font-bold uppercase tracking-widest text-secondary">
              Destinations
            </h3>
            <ul className="mt-4 space-y-3">
              {topDestinations.map((d) => (
                <li key={d.slug}>
                  <Link
                    to={`/destinations/${d.slug}`}
                    className="font-inter text-sm text-white/70 transition-colors hover:text-cta"
                  >
                    {d.flag} {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-jakarta text-sm font-bold uppercase tracking-widest text-secondary">
              Contact
            </h3>
            <ul className="mt-4 space-y-4 font-inter text-sm text-white/70">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot mt-1 text-cta" aria-hidden="true" />
                <span>{SITE.address.full}</span>
              </li>
              <li>
                <a
                  href={SITE.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-cta"
                >
                  <i className="fa-brands fa-whatsapp text-cta" aria-hidden="true" />
                  {SITE.whatsappNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-cta"
                >
                  <i className="fa-solid fa-envelope text-cta" aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-earth-asia text-cta" aria-hidden="true" />
                Shanghai • Rawalpindi
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center font-inter text-xs text-white/60 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <p>Shanghai-based • Registered in Pakistan</p>
        </div>
      </div>
    </footer>
  )
}
