import { createFileRoute, Link } from '@tanstack/react-router'
import { CtaBand } from '../../components/SiteFooter'
import { PageHero, Photo } from '../../components/ui'
import { accentClasses, services } from '../../data/services'
import { site } from '../../data/site'

export const Route = createFileRoute('/services/')({
  head: () => ({
    meta: [
      { title: `Painting Services | ${site.name}` },
      {
        name: 'description',
        content:
          'Interior and exterior painting, deck and fence staining, cabinet refinishing and commercial painting from Marino Quality Painting.',
      },
    ],
  }),
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Every surface, inside and"
        highlight="out."
        intro="Whether it is one tired hallway or a whole office building, you get the same careful prep, premium paints and tidy crew."
      />
      <section className="px-5 pt-14">
        <ul className="mx-auto grid max-w-6xl gap-14">
          {services.map((service, index) => {
            const accent = accentClasses[service.accent]
            const flip = index % 2 === 1
            return (
              <li
                key={service.id}
                className="reveal grid items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                <div className={`relative ${flip ? 'md:order-2' : ''}`}>
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-[36px] ${accent.bg} ${flip ? '-rotate-3' : 'rotate-3'}`}
                  />
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[36px] border-2 border-ink">
                    <Photo
                      photo={service.photo}
                      alt={`${service.name} project by Marino Quality Painting`}
                      widths={[480, 720, 960]}
                      ratio={0.75}
                      sizes="(min-width: 768px) 46vw, 92vw"
                    />
                  </div>
                </div>
                <div>
                  <span className="chip">{service.audience}</span>
                  <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
                    {service.name}
                  </h2>
                  <p className="mt-4 text-lg text-ink-soft">{service.short}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {service.includes.slice(0, 4).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-ink ${accent.bg}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: service.id }}
                      className="btn-primary"
                    >
                      Learn more <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      to="/contact"
                      search={{ service: service.id }}
                      className="btn-ghost"
                    >
                      Get a quote
                    </Link>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
      <CtaBand />
    </>
  )
}
