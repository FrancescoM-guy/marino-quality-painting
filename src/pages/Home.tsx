import { site } from '../data/site'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { usePageTitle } from '../components/usePageTitle'
import { ColorPlayground } from '../components/ColorPlayground'
import { CtaBand } from '../components/SiteFooter'
import { DripEdge, Eyebrow, PaintStroke, Photo, Sticker } from '../components/ui'
import { stats, steps, testimonials } from '../data/content'
import { accentClasses, services } from '../data/services'


const tickerWords = [
  'Interior',
  'Exterior',
  'Decks',
  'Fences',
  'Cabinets',
  'Offices',
  'Storefronts',
  'Color consults',
]

function Stars() {
  return (
    <span className="flex text-sun" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-5 w-5">
          <path
            fill="currentColor"
            stroke="#12262f"
            strokeWidth="1.2"
            d="M10 1.8l2.5 5.3 5.7.7-4.2 3.9 1.1 5.7L10 14.6l-5.1 2.8 1.1-5.7L1.8 7.8l5.7-.7z"
          />
        </svg>
      ))}
    </span>
  )
}

export default function HomePage() {
  usePageTitle(`${site.name} | Residential & Commercial Painters`)
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <svg
          viewBox="0 0 600 600"
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[560px] w-[560px] text-blush"
        >
          <path
            fill="currentColor"
            d="M421 86c52 37 96 97 104 163 9 66-18 137-62 189s-104 85-170 92c-66 6-138-14-185-60-47-45-69-116-63-181 5-64 38-122 86-163 48-40 112-63 176-67 40-2 77 6 114 27z"
          />
        </svg>
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-20 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div>
            <Eyebrow className="rise">Hey neighbor!</Eyebrow>
            <h1
              className="rise mt-4 text-[3.25rem] font-extrabold sm:text-7xl lg:text-[5.4rem]"
              style={{ animationDelay: '0.08s' }}
            >
              Paint that gets your place{' '}
              <span className="relative inline-block text-coral">
                talked about.
                <PaintStroke className="absolute -bottom-3 left-0 h-5 w-full text-sun" />
              </span>
            </h1>
            <p
              className="rise mt-8 max-w-xl text-lg text-ink-soft sm:text-xl"
              style={{ animationDelay: '0.16s' }}
            >
              Marino Quality Painting is a friendly crew of residential and
              commercial painters. Interiors, exteriors, decks, cabinets and
              storefronts, all done with obsessive prep and a spotless cleanup.
            </p>
            <div
              className="rise mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '0.24s' }}
            >
              <Link to="/contact" className="btn-primary text-lg">
                Get a free estimate <span aria-hidden="true">→</span>
              </Link>
              <Link to="/gallery" className="btn-ghost text-lg">
                See our work
              </Link>
            </div>
            <div
              className="rise mt-9 flex items-center gap-3"
              style={{ animationDelay: '0.32s' }}
            >
              <Stars />
              <p className="text-sm">
                <strong>4.9 out of 5</strong> from 312 local homeowners and
                businesses
              </p>
            </div>
          </div>

          <div
            className="rise relative mx-auto w-full max-w-xl"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="absolute -right-3 -top-3 h-full w-full rotate-3 rounded-[44px] bg-teal" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[44px] border-2 border-ink sm:aspect-[5/5.4]">
              <Photo
                photo="hero"
                alt="Smiling Marino Quality Painting painter rolling a bold coral color onto a living room wall"
                widths={[480, 720, 960, 1200]}
                sizes="(min-width: 1024px) 560px, 92vw"
                className="object-[72%_center]"
                priority
              />
            </div>
            <Sticker
              text="Free estimates • 5-yr warranty • "
              className="absolute -bottom-10 -left-6 h-36 w-36 rounded-full border-2 border-ink bg-sun text-ink shadow-[4px_4px_0_#12262f] sm:-left-12 sm:h-40 sm:w-40"
              center={
                <svg viewBox="0 0 40 40" className="h-12 w-12" aria-hidden="true">
                  <path d="M8 8h20v10H8z" fill="#0b6fb4" stroke="#12262f" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M28 13h4v8H18v5" fill="none" stroke="#12262f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="15.5" y="26" width="5" height="10" rx="1.5" fill="#12262f" />
                </svg>
              }
            />
            <div className="absolute -right-2 top-8 animate-wobble rounded-2xl border-2 border-ink bg-cream px-4 py-3 shadow-[4px_4px_0_#12262f] sm:-right-8">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                Today’s color
              </p>
              <p className="flex items-center gap-2 font-display text-lg font-extrabold">
                <span className="h-4 w-4 rounded-full border-2 border-ink bg-coral" />
                Harbor Blue
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="relative z-10 -rotate-1 border-y-2 border-ink bg-ink py-4 text-cream" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...tickerWords, ...tickerWords, ...tickerWords, ...tickerWords].map(
            (word, i) => (
              <span key={i} className="flex items-center gap-10 font-display text-3xl font-extrabold uppercase">
                {word}
                <span
                  className={`inline-block h-4 w-4 rounded-full ${['bg-coral', 'bg-sun', 'bg-teal', 'bg-blush'][i % 4]}`}
                />
              </span>
            ),
          )}
        </div>
      </div>

      {/* Services */}
      <section className="px-5 pb-10 pt-24 sm:pt-32" aria-labelledby="services-heading">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow className="reveal">What we paint</Eyebrow>
              <h2 id="services-heading" className="reveal mt-3 text-4xl font-extrabold sm:text-6xl">
                Pretty much anything that holds still.
              </h2>
            </div>
            <div className="reveal">
              <Link to="/services" className="btn-ghost">
                All services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-6">
            {services.map((service, index) => {
              const accent = accentClasses[service.accent]
              const layout = [
                'md:col-span-4 md:row-span-2',
                'md:col-span-2 md:row-span-2',
                'md:col-span-2',
                'md:col-span-2',
                'md:col-span-2',
              ][index]
              const big = index === 0
              return (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className={`reveal group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[32px] border-2 border-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-teal ${layout} ${big ? 'md:min-h-[560px]' : ''}`}
                  style={{ transitionDelay: `${(index % 3) * 0.08}s` }}
                >
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    <Photo
                      photo={service.photo}
                      alt=""
                      widths={big ? [640, 960, 1280] : [400, 640, 800]}
                      sizes={big ? '(min-width: 768px) 66vw, 92vw' : '(min-width: 768px) 33vw, 92vw'}
                    />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/25 to-transparent" />
                  <div className="relative p-6 text-cream sm:p-8">
                    <span className={`chip !border-cream ${accent.bg} ${service.accent === 'sun' ? 'text-ink' : 'text-cream'}`}>
                      {service.audience}
                    </span>
                    <h3 className={`mt-4 font-extrabold ${big ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>
                      {service.name}
                    </h3>
                    <p className={`mt-2 text-cream/85 ${big ? 'max-w-md text-lg' : ''}`}>
                      {service.short}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 font-bold">
                      Explore
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <ColorPlayground />

      {/* Residential vs Commercial */}
      <section className="px-5 pb-24" aria-label="Who we work with">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <article className="reveal card-pop relative overflow-hidden !bg-blush p-8 sm:p-10">
            <p className="font-hand text-3xl text-coral -rotate-2">For homeowners</p>
            <h2 className="mt-2 text-4xl font-extrabold">Residential</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Living rooms, nurseries, whole-house exteriors and that deck you
              keep meaning to deal with. We work around naps, pets and school
              runs.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {['Interior', 'Exterior', 'Decks & Fences', 'Cabinets'].map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to={`/contact?service=${'interior'}`} className="btn-primary">
                Plan my home project
              </Link>
            </div>
          </article>
          <article className="reveal card-pop relative overflow-hidden !bg-mint p-8 sm:p-10" style={{ transitionDelay: '0.1s' }}>
            <p className="font-hand text-3xl text-teal -rotate-2">For businesses</p>
            <h2 className="mt-2 text-4xl font-extrabold">Commercial</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Offices, restaurants, retail and multi-unit properties, painted
              nights and weekends so your doors stay open and your customers
              stay happy.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {['Offices', 'Retail', 'Restaurants', 'HOAs & apartments'].map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                to={`/services/${'commercial'}`}
                className="btn border-2 border-ink bg-teal text-cream shadow-[4px_4px_0_#12262f]"
              >
                Commercial services
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Process + stats */}
      <section className="relative bg-teal text-cream" aria-labelledby="process-heading">
        <DripEdge className="-mt-px bg-teal text-cream" />
        <div className="mx-auto max-w-6xl px-5 pb-24 pt-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="reveal font-hand text-3xl text-sun -rotate-2">How it works</p>
              <h2 id="process-heading" className="reveal mt-3 text-4xl font-extrabold sm:text-6xl">
                Four steps from “ugh” to “wow.”
              </h2>
              <dl className="mt-10 grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="reveal flex flex-col rounded-3xl border-2 border-cream/30 bg-teal-deep/50 p-5"
                    style={{ transitionDelay: `${i * 0.06}s` }}
                  >
                    <dt className="text-sm text-cream/75">{stat.label}</dt>
                    <dd className="order-first font-display text-4xl font-extrabold text-sun">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <ol className="grid gap-5 sm:grid-cols-2">
              {steps.map((step, i) => (
                <li
                  key={step.n}
                  className={`reveal rounded-[28px] border-2 border-ink bg-cream p-7 text-ink shadow-[6px_6px_0_#12262f] ${i % 2 === 1 ? 'sm:translate-y-10' : ''}`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <span className={`font-display text-6xl font-extrabold ${['text-coral', 'text-sun', 'text-teal', 'text-navy'][i]}`}>
                    {step.n}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold">{step.title}</h3>
                  <p className="mt-2 text-ink-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <DripEdge className="bg-cream text-teal" />
      </section>

      {/* Testimonials */}
      <section className="px-5 pt-16 pb-4" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-6xl">
          <Eyebrow className="reveal">Kind words</Eyebrow>
          <h2 id="reviews-heading" className="reveal mt-3 max-w-2xl text-4xl font-extrabold sm:text-6xl">
            Neighbors who can’t stop showing off.
          </h2>
        </div>
        <ul className="mx-auto mt-12 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto pb-8 pt-2 [scrollbar-width:thin]">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className={`reveal card-pop w-[85%] shrink-0 snap-start p-7 sm:w-[420px] ${['!bg-paper rotate-[-1.5deg]', '!bg-mint rotate-1', '!bg-blush rotate-[-1deg]', '!bg-cream rotate-[1.5deg]'][i % 4]}`}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <figure>
                <Stars />
                <blockquote className="mt-4 text-lg leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t-2 border-dashed border-ink/25 pt-4">
                  <span className="block font-display text-xl font-bold">{t.name}</span>
                  <span className="text-sm text-ink-soft">{t.detail}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
