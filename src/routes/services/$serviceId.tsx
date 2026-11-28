import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { QuoteForm } from '../../components/QuoteForm'
import { DripEdge, Eyebrow, PaintStroke, Photo } from '../../components/ui'
import { steps } from '../../data/content'
import { accentClasses, findService, services } from '../../data/services'
import { site } from '../../data/site'

export const Route = createFileRoute('/services/$serviceId')({
  loader: ({ params }) => {
    const service = findService(params.serviceId)
    if (!service) throw notFound()
    return service
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.name} | ${site.name}` },
            { name: 'description', content: `${loaderData.short} ${loaderData.intro.split('. ')[0]}.` },
            { property: 'og:title', content: `${loaderData.name} | ${site.name}` },
            { property: 'og:description', content: loaderData.short },
          ],
        }
      : {},
  component: ServicePage,
})

function ServicePage() {
  const service = Route.useLoaderData()
  const accent = accentClasses[service.accent]
  const others = services.filter((s) => s.id !== service.id)
  const onDarkAccent = service.accent !== 'sun'

  return (
    <>
      {/* Hero */}
      <section className={`relative ${accent.soft}`}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-8 sm:pt-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="rise text-sm font-semibold text-ink-soft">
              <Link to="/services" className="hover:underline">
                Services
              </Link>{' '}
              / <span aria-current="page">{service.name}</span>
            </nav>
            <Eyebrow className="rise mt-5" >{service.name}</Eyebrow>
            <h1 className="rise mt-3 text-5xl font-extrabold sm:text-6xl lg:text-7xl" style={{ animationDelay: '0.08s' }}>
              {service.headline}
            </h1>
            <p className="rise mt-6 max-w-xl text-lg text-ink-soft" style={{ animationDelay: '0.16s' }}>
              {service.intro}
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '0.24s' }}>
              <a href="#quote" className="btn-primary text-lg">
                Get a free {service.navLabel.toLowerCase()} quote{' '}
                <span aria-hidden="true">↓</span>
              </a>
              <a href={site.phoneHref} className="btn-ghost text-lg">
                {site.phone}
              </a>
            </div>
          </div>
          <div className="rise relative" style={{ animationDelay: '0.12s' }}>
            <div aria-hidden="true" className={`absolute -inset-2 rotate-2 rounded-[44px] ${accent.bg}`} />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[40px] border-2 border-ink">
              <Photo
                photo={service.photo}
                alt={`${service.name} by Marino Quality Painting`}
                widths={[560, 840, 1200]}
                ratio={0.75}
                sizes="(min-width: 1024px) 560px, 92vw"
                priority
              />
            </div>
            <div className="absolute -bottom-6 right-6 rounded-2xl border-2 border-ink bg-cream px-5 py-3 shadow-[4px_4px_0_#12262f]">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Typical timeline</p>
              <p className="font-display text-xl font-extrabold">{service.typicalTimeline}</p>
            </div>
          </div>
        </div>
        <DripEdge className={`${accent.softText} -mt-px bg-cream`} />
      </section>

      {/* What's included */}
      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="reveal text-4xl font-extrabold sm:text-5xl">
              What’s{' '}
              <span className="relative inline-block">
                included
                <PaintStroke className={`absolute -bottom-2 left-0 h-4 w-full ${accent.text}`} />
              </span>
            </h2>
            <p className="reveal mt-5 text-lg text-ink-soft">
              Every {service.name.toLowerCase()} project comes with a written
              scope, premium materials, daily cleanup and our five-year
              workmanship warranty.
            </p>
            <div className="reveal relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[32px] border-2 border-ink lg:block">
              <Photo photo={service.secondaryPhoto} alt="" widths={[480, 720]} ratio={0.75} sizes="40vw" />
            </div>
          </div>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {service.includes.map((item, i) => (
              <li
                key={item}
                className="reveal flex items-start gap-4 rounded-3xl border-2 border-ink bg-white p-5 transition-transform hover:-translate-y-1 hover:rotate-[-0.6deg]"
                style={{ transitionDelay: `${i * 0.05}s` }}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink ${accent.bg} ${onDarkAccent ? 'text-cream' : 'text-ink'}`}
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5">
                    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="pt-1 font-semibold">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-ink px-5 py-20 text-cream">
        <div className="mx-auto max-w-6xl">
          <p className="reveal font-hand text-3xl text-sun -rotate-2">Why it looks this good</p>
          <h2 className="reveal mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">
            The little things we refuse to skip.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-[1.2fr_1fr_1fr]">
            {service.highlights.map((h, i) => (
              <article
                key={h.title}
                className={`reveal rounded-[28px] border-2 p-7 ${i === 0 ? `${accent.bg} ${onDarkAccent ? 'text-cream' : 'text-ink'} border-cream` : 'border-cream/25 bg-cream/5'}`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <span className="font-display text-5xl font-extrabold opacity-60">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-extrabold">{h.title}</h3>
                <p className={`mt-3 ${i === 0 ? '' : 'text-cream/75'}`}>{h.body}</p>
              </article>
            ))}
          </div>
          <ol className="mt-16 grid gap-4 border-t border-cream/20 pt-10 sm:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n} className="reveal">
                <span className="font-display text-sm font-bold text-sun">{step.n}</span>
                <p className="mt-1 font-display text-xl font-bold">{step.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + quote */}
      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <Eyebrow className="reveal">Good questions</Eyebrow>
            <h2 className="reveal mt-3 text-4xl font-extrabold">
              {service.navLabel} FAQs
            </h2>
            <div className="mt-8 space-y-3">
              {service.faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="reveal group rounded-3xl border-2 border-ink bg-white p-5 open:bg-paper"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-ink-soft">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div id="quote" className="scroll-mt-32">
            <h2 className="reveal text-4xl font-extrabold">
              Get your free {service.navLabel.toLowerCase()} estimate
            </h2>
            <p className="reveal mb-8 mt-3 text-lg text-ink-soft">
              Tell us a little about the job and we will reply within one
              business day.
            </p>
            <QuoteForm key={service.id} defaultService={service.id} />
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-extrabold">More ways we can help</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.id}>
                <Link
                  to="/services/$serviceId"
                  params={{ serviceId: other.id }}
                  className="group block overflow-hidden rounded-[28px] border-2 border-ink bg-white transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0_#12262f] focus-visible:outline-3 focus-visible:outline-teal"
                >
                  <div className="aspect-[16/10] overflow-hidden border-b-2 border-ink">
                    <Photo
                      photo={other.photo}
                      alt=""
                      widths={[360, 540]}
                      ratio={0.625}
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 92vw"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <span className="font-display text-lg font-bold">{other.name}</span>
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
