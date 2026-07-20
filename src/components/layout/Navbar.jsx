import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SITE } from '../../data/site'
import useLockBodyScroll from '../../hooks/useLockBodyScroll'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
]

function Brand({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex shrink-0 items-center gap-2.5"
      aria-label="Travia Education Consultants — Home"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
        <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-jakarta text-lg font-extrabold tracking-tight text-primary">
          TRAVIA
          <span className="hidden md:inline"> Education Consultants</span>
        </span>
        <span className="mt-0.5 hidden text-[11px] font-medium uppercase tracking-widest text-ink/50 sm:inline">
          Study Abroad Experts
        </span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useLockBodyScroll(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close drawer on route change.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Esc closes the drawer.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative py-2 font-inter text-sm font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-cta after:transition-all ${
      isActive
        ? 'font-semibold text-primary after:w-full'
        : 'text-ink/70 hover:text-primary after:w-0 hover:after:w-full'
    }`

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? 'border-accent/60 shadow-md' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <div className="flex items-center gap-3">
          <Brand />
          <span className="hidden items-center gap-1.5 rounded-full bg-secondary/15 px-3 py-1 text-xs font-semibold text-primary lg:inline-flex">
            <i className="fa-solid fa-location-dot text-cta" aria-hidden="true" />
            Shanghai • Rawalpindi
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Travia on Facebook"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/10 sm:flex"
          >
            <i className="fa-brands fa-facebook-f" aria-hidden="true" />
          </a>
          <a
            href={SITE.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-cta px-5 py-2.5 font-jakarta text-sm font-semibold text-white transition-all hover:brightness-110 sm:inline-flex"
          >
            <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
            Free Consultation
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-primary transition-colors hover:bg-primary/10 lg:hidden"
          >
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-xl`} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl animate-slide-in-right">
            <div className="flex items-center justify-between border-b border-accent/60 p-4">
              <Brand onClick={() => setOpen(false)} />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl text-primary hover:bg-primary/10"
              >
                <i className="fa-solid fa-xmark text-xl" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 font-inter text-base font-medium transition-colors ${
                      isActive ? 'bg-primary/10 font-semibold text-primary' : 'text-ink hover:bg-bg'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}

              <a
                href={SITE.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-cta px-5 py-3.5 font-jakarta font-semibold text-white transition-all hover:brightness-110"
              >
                <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" />
                Free Consultation
              </a>

              <div className="mt-6 space-y-3 border-t border-accent/60 pt-6 text-sm text-ink/70">
                <a href={SITE.whatsappLink} className="flex items-center gap-3 hover:text-primary">
                  <i className="fa-brands fa-whatsapp text-cta" aria-hidden="true" />
                  {SITE.whatsappNumber}
                </a>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-primary">
                  <i className="fa-solid fa-envelope text-cta" aria-hidden="true" />
                  {SITE.email}
                </a>
                <p className="flex items-start gap-3">
                  <i className="fa-solid fa-location-dot mt-1 text-cta" aria-hidden="true" />
                  <span>{SITE.address.full}</span>
                </p>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-primary"
                >
                  <i className="fa-brands fa-facebook-f text-cta" aria-hidden="true" />
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
