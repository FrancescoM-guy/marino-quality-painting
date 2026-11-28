import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { CtaBand } from '../components/SiteFooter'
import { PageHero, Photo } from '../components/ui'
import { gallery, type GalleryCategory } from '../data/content'
import { cdn } from '../data/images'
import { site } from '../data/site'

export const Route = createFileRoute('/gallery')({
  head: () => ({
    meta: [
      { title: `Our Work | ${site.name}` },
      {
        name: 'description',
        content:
          'Before-you-know-it transformations: interiors, exteriors, decks, cabinets and commercial spaces painted by Marino Quality Painting.',
      },
    ],
  }),
  component: GalleryPage,
})

const filters: ('All' | GalleryCategory)[] = [
  'All',
  'Interior',
  'Exterior',
  'Decks & Fences',
  'Cabinets',
  'Commercial',
]

function GalleryPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [active, setActive] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const items = gallery.filter(
    (item) => filter === 'All' || item.category === filter,
  )
  const current = active === null ? null : items[active]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (current && !dialog.open) dialog.showModal()
    if (!current && dialog.open) dialog.close()
  }, [current])

  useEffect(() => {
    if (active === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight')
        setActive((i) => (i === null ? i : (i + 1) % items.length))
      if (event.key === 'ArrowLeft')
        setActive((i) =>
          i === null ? i : (i - 1 + items.length) % items.length,
        )
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, items.length])

  return (
    <>
      <PageHero
        tone="mint"
        eyebrow="Fresh off the drop cloth"
        title="Our favorite"
        highlight="makeovers."
        intro="A peek at recent homes and businesses we have brightened up. Tap any project for a closer look."
      />

      <section className="px-5 pt-10">
        <div className="mx-auto max-w-6xl">
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
          >
            {filters.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => {
                  setFilter(option)
                  setActive(null)
                }}
                className={`rounded-full border-2 border-ink px-5 py-2 font-bold transition-all focus-visible:outline-3 focus-visible:outline-teal ${
                  filter === option
                    ? 'bg-ink text-cream shadow-[3px_3px_0_#0b6fb4]'
                    : 'bg-white hover:-translate-y-0.5 hover:bg-sun'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
            Showing {items.length} {items.length === 1 ? 'project' : 'projects'}
          </p>

          <ul className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {items.map((item, index) => (
              <li
                key={`${filter}-${item.title}`}
                className="rise mb-6 break-inside-avoid"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  className="group block w-full overflow-hidden rounded-[28px] border-2 border-ink bg-white text-left transition-transform hover:-translate-y-1 hover:rotate-[-0.5deg] hover:shadow-[6px_6px_0_#12262f] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-teal"
                >
                  <div
                    className={`overflow-hidden border-b-2 border-ink ${item.tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}
                  >
                    <Photo
                      photo={item.photo}
                      alt={item.title}
                      widths={[400, 640, 800]}
                      ratio={item.tall ? 1.25 : 0.75}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 p-5">
                    <div>
                      <p className="font-display text-xl font-bold">
                        {item.title}
                      </p>
                      <p className="text-sm text-ink-soft">{item.location}</p>
                    </div>
                    <span className="chip shrink-0 !text-xs">
                      {item.category}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActive(null)
        }}
        className="m-auto w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
        aria-label={current ? current.title : 'Project photo'}
      >
        {current && (
          <figure className="relative overflow-hidden rounded-[32px] border-2 border-ink bg-cream">
            <img
              src={cdn(current.photo, 1400)}
              alt={current.title}
              className="max-h-[72vh] w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="font-display text-2xl font-bold">
                  {current.title}
                </p>
                <p className="text-ink-soft">
                  {current.location} · {current.category}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn-ghost !px-4"
                  onClick={() =>
                    setActive((i) =>
                      i === null ? i : (i - 1 + items.length) % items.length,
                    )
                  }
                >
                  <span aria-hidden="true">←</span>
                  <span className="sr-only">Previous project</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost !px-4"
                  onClick={() =>
                    setActive((i) => (i === null ? i : (i + 1) % items.length))
                  }
                >
                  <span aria-hidden="true">→</span>
                  <span className="sr-only">Next project</span>
                </button>
                <button
                  type="button"
                  className="btn-primary !px-5"
                  onClick={() => setActive(null)}
                  autoFocus
                >
                  Close
                </button>
              </div>
            </figcaption>
          </figure>
        )}
      </dialog>

      <CtaBand
        title="Want yours in the gallery?"
        body="Every one of these started with a quick, free estimate. Yours could be next."
      />
    </>
  )
}
