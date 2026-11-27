import { Link } from '@tanstack/react-router'
import { PaintStroke } from './ui'

export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-display text-[9rem] font-extrabold leading-none text-coral sm:text-[12rem]">
          404
        </p>
        <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">
          Oops, we{' '}
          <span className="relative inline-block">
            painted over
            <PaintStroke className="absolute -bottom-2 left-0 h-4 w-full text-sun" />
          </span>{' '}
          this page.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-ink-soft">
          The page you are looking for isn’t here. Let’s get you back to
          somewhere more colorful.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            Back to home
          </Link>
          <Link to="/services" className="btn-ghost">
            Browse services
          </Link>
        </div>
      </div>
    </section>
  )
}
