import { createFileRoute } from '@tanstack/react-router'
import { CtaBand } from '../components/SiteFooter'
import { Eyebrow, PageHero, Photo, Sticker } from '../components/ui'
import { stats, values } from '../data/content'
import { site } from '../data/site'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: `About Us | ${site.name}` },
      {
        name: 'description',
        content:
          'Meet Marino Quality Painting: a friendly, fully insured crew of residential and commercial painters who obsess over prep and cleanup.',
      },
    ],
  }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <PageHero
        tone="blush"
        eyebrow="Nice to meet you"
        title="Painters with a soft spot for"
        highlight="good color."
        intro="We started Marino Quality Painting because we were tired of hearing horror stories about no-show contractors and sloppy edges. So we built the crew we would want in our own homes."
      />

      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal relative">
            <div aria-hidden="true" className="absolute -inset-3 -rotate-2 rounded-[44px] bg-sun" />
            <div className="relative aspect-[16/11] overflow-hidden rounded-[40px] border-2 border-ink">
              <Photo
                photo="team"
                alt="The Marino Quality Painting crew smiling with rollers and brushes outside a freshly painted storefront"
                widths={[560, 840, 1200]}
                ratio={0.6875}
                sizes="(min-width: 1024px) 580px, 92vw"
              />
            </div>
            <Sticker
              text="Licensed • Insured • Local • "
              className="absolute -right-4 -top-10 h-32 w-32 rounded-full border-2 border-ink bg-coral text-cream shadow-[4px_4px_0_#12262f] sm:h-36 sm:w-36"
              center={<span className="font-display text-3xl font-extrabold">A+</span>}
            />
          </div>
          <div>
            <Eyebrow className="reveal">Our story</Eyebrow>
            <h2 className="reveal mt-3 text-4xl font-extrabold sm:text-5xl">
              Small enough to care. Big enough to handle the whole building.
            </h2>
            <div className="reveal mt-6 space-y-4 text-lg text-ink-soft">
              <p>
                What began as one painter, one van and a lot of drop cloths
                has grown into a full crew handling everything from nursery
                accent walls to multi-story office repaints.
              </p>
              <p>
                We have stayed stubborn about the basics: a written scope for
                every job, a crew lead you can text, real prep before paint and
                a walk-through at the end where you get the final say.
              </p>
            </div>
            <dl className="reveal mt-8 grid grid-cols-2 gap-4">
              {stats.slice(0, 4).map((stat) => (
                <div key={stat.label} className="flex flex-col rounded-3xl border-2 border-ink bg-white p-5">
                  <dt className="text-sm text-ink-soft">{stat.label}</dt>
                  <dd className="order-first font-display text-4xl font-extrabold text-coral">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="px-5 pb-10">
        <div className="mx-auto max-w-6xl">
          <Eyebrow className="reveal">What we promise</Eyebrow>
          <h2 className="reveal mt-3 max-w-2xl text-4xl font-extrabold sm:text-5xl">
            Four promises, painted on the van.
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((value, i) => (
              <li
                key={value.title}
                className={`reveal card-pop p-8 ${['!bg-mint', '!bg-paper', '!bg-blush', '!bg-white'][i]} ${i % 2 === 1 ? 'md:translate-y-8' : ''}`}
                style={{ transitionDelay: `${(i % 2) * 0.08}s` }}
              >
                <span className={`inline-grid h-12 w-12 place-items-center rounded-full border-2 border-ink font-display text-xl font-extrabold ${['bg-teal text-cream', 'bg-sun', 'bg-coral text-cream', 'bg-navy text-cream'][i]}`}>
                  {i + 1}
                </span>
                <h3 className="mt-5 text-3xl font-extrabold">{value.title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Let’s paint something together." />
    </>
  )
}
