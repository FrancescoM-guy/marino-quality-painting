import { useEffect, useId } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { cdn, srcSet, type PhotoKey } from '../data/images'

/** Hand-drawn brush underline. Inherits color from `currentColor`. */
export function PaintStroke({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`stroke-draw ${className}`}
    >
      <path
        d="M4 16 C 60 6, 110 20, 160 11 S 260 6, 296 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        pathLength={1}
      />
    </svg>
  )
}

/** Paint drip edge used between sections. Fill comes from `currentColor`. */
export function DripEdge({
  className = '',
  flip = false,
}: {
  className?: string
  flip?: boolean
}) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[60px] sm:h-[90px] ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 0h1440v22c-38 0-44 30-70 30s-26-30-64-30-46 58-78 58-30-58-70-58-52 18-86 18-40-18-82-18-36 44-66 44-28-44-70-44-62 26-100 26-46-26-92-26-38 62-72 62-32-62-74-62-48 22-88 22-44-22-86-22-34 36-62 36-30-36-72-36-50 30-88 30-48-30-80-30-34 50-60 50-28-50-58-50-32 16-60 16-34-16-60-16V0Z"
      />
    </svg>
  )
}

/** Rotating circular badge text. */
export function Sticker({
  text,
  className = '',
  center,
}: {
  text: string
  className?: string
  center?: React.ReactNode
}) {
  const pathId = `sticker-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
          />
        </defs>
        <text className="fill-current font-display text-[19px] font-extrabold uppercase tracking-[0.18em]">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <span className="relative">{center}</span>
    </div>
  )
}

export function Eyebrow({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={`font-hand text-3xl leading-none text-coral -rotate-2 ${className}`}
    >
      {children}
    </p>
  )
}

export function Photo({
  photo,
  alt,
  widths = [480, 800, 1200],
  ratio,
  sizes = '100vw',
  className = '',
  priority = false,
}: {
  photo: PhotoKey
  alt: string
  widths?: number[]
  ratio?: number
  sizes?: string
  className?: string
  priority?: boolean
}) {
  const largest = widths[widths.length - 1]
  return (
    <img
      src={cdn(photo, largest, ratio ? Math.round(largest * ratio) : undefined)}
      srcSet={srcSet(photo, widths, ratio)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}

/** Adds `is-visible` to `.reveal` elements as they scroll into view. */
export function RevealObserver() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)'),
    )
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}

const heroTones = {
  sun: { bg: 'bg-sun', text: 'text-sun', stroke: 'text-cream' },
  mint: { bg: 'bg-mint', text: 'text-mint', stroke: 'text-teal' },
  blush: { bg: 'bg-blush', text: 'text-blush', stroke: 'text-coral' },
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  intro,
  tone = 'sun',
}: {
  eyebrow: string
  title: string
  highlight: string
  intro: string
  tone?: keyof typeof heroTones
}) {
  const colors = heroTones[tone]
  return (
    <section className="relative">
      <div className={colors.bg}>
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-6 sm:pt-24">
        <Eyebrow className="rise">{eyebrow}</Eyebrow>
        <h1
          className="rise mt-3 max-w-4xl text-5xl font-extrabold sm:text-7xl"
          style={{ animationDelay: '0.08s' }}
        >
          {title}{' '}
          <span className="relative inline-block whitespace-nowrap">
            {highlight}
            <PaintStroke
              className={`absolute -bottom-2 left-0 h-4 w-full sm:h-5 ${colors.stroke}`}
            />
          </span>
        </h1>
        <p
          className="rise mt-6 max-w-2xl text-lg text-ink/80 sm:text-xl"
          style={{ animationDelay: '0.16s' }}
        >
          {intro}
        </p>
      </div>
      </div>
      <DripEdge className={`${colors.text} -mt-px`} />
    </section>
  )
}
