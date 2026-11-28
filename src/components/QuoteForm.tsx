import { useRef, useState, type FormEvent } from 'react'
import { services } from '../data/services'
import { quoteForm } from '../data/site'

type State = 'idle' | 'pending' | 'success' | 'error'

export const timelineOptions = [
  'As soon as possible',
  'Within a month',
  'In 1 – 3 months',
  'Just planning ahead',
]

export function QuoteForm({ defaultService = '' }: { defaultService?: string }) {
  const [state, setState] = useState<State>('idle')
  const [propertyType, setPropertyType] = useState(
    defaultService === 'commercial' ? 'Commercial' : 'Residential',
  )
  const [firstName, setFirstName] = useState('')
  const pending = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current || state === 'success') return
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))
    setFirstName(String(body.get('name') ?? '').split(' ')[0])
    pending.current = true
    setState('pending')
    try {
      const response = await fetch(quoteForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Quote request was not accepted')
      setState('success')
      form.reset()
    } catch {
      setState('error')
    } finally {
      pending.current = false
    }
  }

  if (state === 'success') {
    return (
      <div
        role="status"
        className="card-pop relative overflow-hidden bg-mint p-8 sm:p-12"
      >
        <svg
          viewBox="0 0 80 80"
          className="h-20 w-20 rise"
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="36" fill="#e9b13c" stroke="#12262f" strokeWidth="3" />
          <path
            d="M24 41l11 11 21-24"
            fill="none"
            stroke="#12262f"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h3 className="mt-6 text-4xl font-extrabold">
          Thanks{firstName ? `, ${firstName}` : ''}! Your request is in.
        </h3>
        <p className="mt-3 max-w-lg text-lg text-ink-soft">
          A project lead will reach out within one business day to set up your
          free walkthrough. Start collecting color inspiration in the meantime.
        </p>
        <button
          type="button"
          className="btn-ghost mt-8"
          onClick={() => setState('idle')}
        >
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form
      name={quoteForm.name}
      method="POST"
      action={quoteForm.endpoint}
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      aria-busy={state === 'pending'}
      onChange={() => {
        if (!pending.current && state === 'error') setState('idle')
      }}
      className="card-pop p-6 sm:p-10"
    >
      <input type="hidden" name="form-name" value={quoteForm.name} />
      <input
        type="hidden"
        name="subject"
        value="New estimate request from marino-quality-painting.com"
      />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <fieldset disabled={state === 'pending'} className="grid gap-5 sm:grid-cols-2">
        <legend className="sr-only">Your estimate request</legend>

        <div className="sm:col-span-2">
          <span className="form-label" id="property-type-label">
            What kind of property?
          </span>
          <div
            role="radiogroup"
            aria-labelledby="property-type-label"
            className="grid grid-cols-2 gap-3"
          >
            {['Residential', 'Commercial'].map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-ink px-4 py-3 font-bold transition-all has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-teal ${
                  propertyType === option
                    ? 'bg-sun shadow-[3px_3px_0_#12262f]'
                    : 'bg-white hover:bg-paper'
                }`}
              >
                <input
                  type="radio"
                  name="property-type"
                  value={option}
                  checked={propertyType === option}
                  onChange={() => setPropertyType(option)}
                  className="sr-only"
                />
                {option === 'Residential' ? (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path d="M4 21V5a1 1 0 011-1h9a1 1 0 011 1v16M15 9h4a1 1 0 011 1v11M2 21h20M8 8h3M8 12h3M8 16h3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
                {option}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="quote-name" className="form-label">
            Your name
          </label>
          <input
            id="quote-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            className="form-input"
            placeholder="Jordan Rivera"
          />
        </div>
        <div>
          <label htmlFor="quote-email" className="form-label">
            Email
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="form-input"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="quote-phone" className="form-label">
            Phone <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            className="form-input"
          />
        </div>
        <div>
          <label htmlFor="quote-address" className="form-label">
            Project address or ZIP
          </label>
          <input
            id="quote-address"
            name="address"
            autoComplete="street-address"
            required
            maxLength={200}
            className="form-input"
          />
        </div>
        <div>
          <label htmlFor="quote-service" className="form-label">
            Service
          </label>
          <select
            id="quote-service"
            name="service"
            defaultValue={
              services.find((s) => s.id === defaultService)?.name ??
              'Not sure yet'
            }
            className="form-input"
          >
            {services.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet / a bit of everything</option>
          </select>
        </div>
        <div>
          <label htmlFor="quote-timeline" className="form-label">
            Timeline
          </label>
          <select
            id="quote-timeline"
            name="timeline"
            defaultValue={timelineOptions[1]}
            className="form-input"
          >
            {timelineOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-message" className="form-label">
            Tell us about the project
          </label>
          <textarea
            id="quote-message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            className="form-input"
            placeholder="Rooms or surfaces, current colors, anything that needs repair…"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button type="submit" className="btn-primary text-lg">
            {state === 'pending' ? (
              <>
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                />
                Sending…
              </>
            ) : (
              <>
                Request my free estimate <span aria-hidden="true">→</span>
              </>
            )}
          </button>
          <p className="text-sm text-ink-soft">
            No spam, no pushy sales calls. Just a friendly quote.
          </p>
        </div>
      </fieldset>

      <p role="status" className="sr-only">
        {state === 'pending' ? 'Sending your request…' : ''}
      </p>
      {state === 'error' && (
        <p
          role="alert"
          className="mt-6 rounded-2xl border-2 border-coral-deep bg-blush px-4 py-3 font-semibold text-coral-deep"
        >
          We couldn’t confirm your request was sent. Your details are still
          here, so please try again, or give us a call.
        </p>
      )}
    </form>
  )
}
