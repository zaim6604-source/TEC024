import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { INSTITUTE, waLink } from '@/data/content';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/about', label: 'About' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/results', label: 'Results' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-soft backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Brand />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-primary'
                      : 'text-ink/70 hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={INSTITUTE.facebook}
            target="_blank"
            rel="noreferrer"
            className="grid h-10 w-10 place-items-center rounded-full bg-background text-primary transition hover:bg-primary hover:text-white"
            aria-label="Facebook"
          >
            <i className="fa-brands fa-facebook-f" />
          </a>
          <a
            href={waLink(
              "Hello Pearl Institute, I'd like to book a free demo class."
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-cta text-sm"
          >
            <i className="fa-brands fa-whatsapp" />
            Book Free Demo
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-xl bg-white text-primary shadow-soft lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-lg`} />
        </button>
      </nav>

      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Pearl Institute home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-highlight text-white shadow-soft lg:h-11 lg:w-11">
        <i className="fa-solid fa-graduation-cap text-base lg:text-lg" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-extrabold text-ink lg:text-xl">
          <span className="hidden sm:inline">{INSTITUTE.name}</span>
          <span className="sm:hidden">{INSTITUTE.shortName}</span>
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary/80">
          Rawalpindi
        </span>
      </span>
    </Link>
  );
}

function MobileDrawer({ open, onClose }) {
  return (
    <div
      className={`lg:hidden ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <div
        className={`fixed inset-0 top-16 z-40 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <div
        className={`fixed inset-x-0 top-16 z-50 max-h-[80vh] overflow-y-auto rounded-b-3xl bg-white px-4 pb-6 pt-2 shadow-card transition-all duration-300 ${
          open
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <BrandRow />
        <ul className="mt-3 flex flex-col gap-1">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-ink/80 hover:bg-background'
                  }`
                }
              >
                <span>{item.label}</span>
                <i className="fa-solid fa-chevron-right text-xs opacity-50" />
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={waLink(
              "Hello Pearl Institute, I'd like to book a free demo class."
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-cta w-full"
          >
            <i className="fa-brands fa-whatsapp" />
            Book a Free Demo Class
          </a>
          <a
            href={INSTITUTE.facebook}
            target="_blank"
            rel="noreferrer"
            className="btn w-full justify-center gap-2 bg-background text-primary"
          >
            <i className="fa-brands fa-facebook-f" />
            Visit us on Facebook
          </a>
        </div>
      </div>
    </div>
  );
}

function BrandRow() {
  return (
    <div className="flex items-center gap-2 border-b border-primary/10 pb-3">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-white">
        <i className="fa-solid fa-graduation-cap" />
      </span>
      <span className="font-heading text-base font-bold text-ink">
        {INSTITUTE.name}
      </span>
    </div>
  );
}
