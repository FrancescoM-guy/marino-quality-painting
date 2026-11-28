import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { services } from '../data/services'
import { site } from '../data/site'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-teal"
      aria-label={`${site.name} home`}
    >
      <svg
        viewBox="0 0 48 48"
        className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:-rotate-12"
        aria-hidden="true"
      >
        <rect x="6" y="6" width="30" height="16" rx="5" fill="#0b6fb4" />
        <rect
          x="6"
          y="6"
          width="30"
          height="16"
          rx="5"
          fill="none"
          stroke={light ? '#f7f3e8' : '#12262f'}
          strokeWidth="2.5"
        />
        <path
          d="M36 14h5v10H22v6"
          fill="none"
          stroke={light ? '#f7f3e8' : '#12262f'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="19" y="30" width="6" height="13" rx="2" fill="#e9b13c" />
        <path
          d="M12 22v4c0 2 3 2 3 0v-4M26 22v6c0 2 3 2 3 0v-6"
          fill="#0b6fb4"
        />
      </svg>
      <span className="leading-none">
        <span
          className={`block font-display text-2xl font-extrabold tracking-tight ${light ? 'text-cream' : 'text-ink'}`}
        >
          Marino
        </span>
        <span className="block font-hand text-xl text-coral -mt-0.5">
          Quality Painting Co.
        </span>
      </span>
    </Link>
  )
}

const navLinkClass =
  'rounded-full px-3.5 py-2 font-bold text-ink transition-colors hover:bg-sun focus-visible:outline-3 focus-visible:outline-teal'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/95 backdrop-blur">
      <div className="bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-1.5 text-sm">
          <p className="truncate">
            <span className="text-sun font-bold">Free estimates</span> ·{' '}
            {site.serviceArea}
          </p>
          <a
            href={site.phoneHref}
            className="hidden shrink-0 font-bold hover:text-sun sm:block"
          >
            Call {site.phone}
          </a>
        </div>
      </div>
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3"
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          <li className="group relative">
            <Link
              to="/services"
              className={navLinkClass}
              activeProps={{ className: 'bg-mint' }}
              aria-haspopup="true"
            >
              Services
              <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:rotate-180">
                ▾
              </span>
            </Link>
            <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <ul className="card-pop w-72 p-2">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: service.id }}
                      className="block rounded-2xl px-4 py-3 hover:bg-paper focus-visible:bg-paper focus-visible:outline-none"
                    >
                      <span className="block font-bold">{service.name}</span>
                      <span className="block text-sm text-ink-soft">
                        {service.audience}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          <li>
            <Link
              to="/services/$serviceId"
              params={{ serviceId: 'commercial' }}
              className={navLinkClass}
              activeProps={{ className: 'bg-mint' }}
            >
              Commercial
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              className={navLinkClass}
              activeProps={{ className: 'bg-mint' }}
            >
              Our Work
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={navLinkClass}
              activeProps={{ className: 'bg-mint' }}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={navLinkClass}
              activeProps={{ className: 'bg-mint' }}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden !py-2.5 sm:inline-flex">
            Free estimate
          </Link>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-sun lg:hidden focus-visible:outline-3 focus-visible:outline-teal"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h12M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t-2 border-ink bg-cream lg:hidden"
        >
          <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-5">
            {services.map((service, index) => (
              <li
                key={service.id}
                className="rise"
                style={{ animationDelay: `${index * 0.04}s` }}
              >
                <Link
                  to="/services/$serviceId"
                  params={{ serviceId: service.id }}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl font-bold hover:bg-paper"
                >
                  {service.name}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
            <li className="mt-3 grid grid-cols-3 gap-2 border-t-2 border-dashed border-ink/30 pt-4">
              <Link to="/gallery" className="btn-ghost justify-center !px-3">
                Our Work
              </Link>
              <Link to="/about" className="btn-ghost justify-center !px-3">
                About
              </Link>
              <Link to="/contact" className="btn-ghost justify-center !px-3">
                Contact
              </Link>
            </li>
            <li className="mt-3">
              <Link to="/contact" className="btn-primary w-full justify-center">
                Get my free estimate
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
