import { createFileRoute } from '@tanstack/react-router'
import { QuoteForm } from '../components/QuoteForm'
import { Eyebrow, PageHero } from '../components/ui'
import { findService } from '../data/services'
import { site } from '../data/site'

type ContactSearch = { service?: string }

export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const service =
      typeof search.service === 'string' && findService(search.service)
        ? search.service
        : undefined
    return service ? { service } : {}
  },
  head: () => ({
    meta: [
      { title: `Contact & Free Estimates | ${site.name}` },
      {
        name: 'description',
        content:
          'Request a free painting estimate from Marino Quality Painting. Residential and commercial, interior and exterior, decks, fences and cabinets.',
      },
    ],
  }),
  component: ContactPage,
})

const contactCards = [
  {
    label: 'Call or text',
    value: site.phone,
    href: site.phoneHref,
    tone: 'bg-sun',
  },
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    tone: 'bg-mint',
  },
  { label: 'Hours', value: site.hours, tone: 'bg-blush' },
]

function ContactPage() {
  const { service } = Route.useSearch()
  return (
    <>
      <PageHero
        eyebrow="Free estimates, friendly people"
        title="Let’s talk about your"
        highlight="next color."
        intro="Send a few details and a project lead will get back to you within one business day to schedule a free, no-pressure walkthrough."
      />

      <section className="px-5 pt-12 pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.45fr_1fr]">
          <div className="rise" style={{ animationDelay: '0.2s' }}>
            <QuoteForm key={service ?? 'none'} defaultService={service} />
          </div>

          <aside className="space-y-5" aria-label="Other ways to reach us">
            {contactCards.map((card, i) => {
              const content = (
                <>
                  <span className="text-sm font-bold uppercase tracking-wider text-ink-soft">
                    {card.label}
                  </span>
                  <span className="mt-1 block break-words font-display text-2xl font-extrabold">
                    {card.value}
                  </span>
                </>
              )
              const className = `rise block rounded-[28px] border-2 border-ink p-6 ${card.tone} ${card.href ? 'transition-transform hover:-translate-y-1 hover:rotate-[-1deg] hover:shadow-[5px_5px_0_#12262f] focus-visible:outline-3 focus-visible:outline-teal' : ''}`
              const style = { animationDelay: `${0.25 + i * 0.07}s` }
              return card.href ? (
                <a key={card.label} href={card.href} className={className} style={style}>
                  {content}
                </a>
              ) : (
                <div key={card.label} className={className} style={style}>
                  {content}
                </div>
              )
            })}

            <div className="rise rounded-[28px] border-2 border-dashed border-ink/40 p-6" style={{ animationDelay: '0.5s' }}>
              <Eyebrow className="!text-2xl">What happens next?</Eyebrow>
              <ol className="mt-4 space-y-3">
                {[
                  'We reply within one business day',
                  'A free on-site or video walkthrough',
                  'An itemized written quote in 48 hours',
                  'You pick a start date that suits you',
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-cream">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="text-sm text-ink-soft">{site.serviceArea}.</p>
          </aside>
        </div>
      </section>
    </>
  )
}
