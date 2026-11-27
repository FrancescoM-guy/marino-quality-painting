import { Link } from '@tanstack/react-router'
import { services } from '../data/services'
import { site } from '../data/site'
import { DripEdge } from './ui'
import { Logo } from './SiteHeader'

export function CtaBand({
  title = 'Ready for a color change?',
  body = 'Tell us about your project and we will have a detailed, no-pressure estimate back to you within 48 hours.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="px-5 py-20">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[40px] border-2 border-ink bg-coral px-8 py-14 text-white sm:px-14 sm:py-16" style={{ boxShadow: '10px 10px 0 #231a14' }}>
        <svg
          viewBox="0 0 200 200"
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-sun opacity-90"
        >
          <path
            fill="currentColor"
            d="M44.7,-58.6C57.1,-48.3,66.1,-34.1,70.6,-18.3C75.1,-2.5,75.2,14.9,68.5,29.1C61.8,43.3,48.3,54.3,33.2,61.5C18.1,68.7,1.4,72.1,-16.4,70.5C-34.2,68.9,-53.1,62.3,-63.6,49C-74.1,35.7,-76.2,15.8,-72.8,-2.1C-69.4,-20,-60.5,-35.9,-47.7,-46.4C-34.9,-56.9,-17.5,-62,-0.6,-61.3C16.3,-60.6,32.3,-68.9,44.7,-58.6Z"
            transform="translate(100 100)"
          />
        </svg>
        <div className="relative grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-hand text-3xl text-ink -rotate-2">
              Let’s get your project rolling
            </p>
            <h2 className="mt-2 text-4xl font-extrabold sm:text-6xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/90">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              to="/contact"
              className="btn border-2 border-ink bg-cream text-ink"
              style={{ boxShadow: '4px 4px 0 #231a14' }}
            >
              Book a free estimate <span aria-hidden="true">→</span>
            </Link>
            <a
              href={site.phoneHref}
              className="btn border-2 border-cream text-cream hover:bg-ink"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-10 bg-teal-deep text-cream">
      <DripEdge className="-mt-px bg-teal-deep text-cream" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-12 pt-10 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-cream/80">
            Residential and commercial painters who show up on time, protect
            everything in sight, and leave the place spotless.
          </p>
          <p className="mt-6 font-hand text-3xl text-sun -rotate-2">
            Licensed · Insured · Warrantied
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-sun">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  to="/services/$serviceId"
                  params={{ serviceId: service.id }}
                  className="hover:text-sun hover:underline"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-sun">Company</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <Link to="/about" className="hover:text-sun hover:underline">
                About us
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-sun hover:underline">
                Our work
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-sun hover:underline">
                All services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-sun hover:underline">
                Free estimate
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-sun">
            Say hello
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={site.phoneHref}
                className="font-display text-2xl font-bold hover:text-sun"
              >
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="break-all hover:text-sun hover:underline"
              >
                {site.email}
              </a>
            </li>
            <li className="text-cream/80">{site.hours}</li>
            <li className="text-cream/80">{site.serviceArea}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-cream/70">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>acclaimed-painting.com</p>
        </div>
      </div>
    </footer>
  )
}
