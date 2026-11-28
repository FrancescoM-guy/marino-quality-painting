import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { wallColors } from '../data/content'
import { Eyebrow } from './ui'

function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return 0.299 * r + 0.587 * g + 0.114 * b < 140
}

export function ColorPlayground() {
  const [color, setColor] = useState(wallColors[2])
  const [trim, setTrim] = useState('#f7f3e8')

  return (
    <section className="px-5 py-20 sm:py-28" aria-labelledby="playground-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="reveal relative order-2 lg:order-1">
          <div className="card-pop overflow-hidden !rounded-[36px] p-0">
            <svg
              viewBox="0 0 640 420"
              role="img"
              aria-label={`Illustrated living room with ${color.name} walls`}
              className="block h-auto w-full"
            >
              <rect
                width="640"
                height="320"
                style={{ fill: color.hex, transition: 'fill 0.6s ease' }}
              />
              {/* window */}
              <rect x="70" y="60" width="150" height="170" rx="6" style={{ fill: trim, transition: 'fill 0.6s ease' }} />
              <rect x="82" y="72" width="126" height="146" rx="3" fill="#cfe8e4" />
              <path d="M145 72v146M82 145h126" stroke={trim} strokeWidth="8" />
              <circle cx="180" cy="104" r="16" fill="#e9b13c" opacity="0.85" />
              {/* art */}
              <rect x="360" y="70" width="110" height="80" rx="4" fill="#f7f3e8" stroke="#12262f" strokeWidth="4" />
              <path d="M372 136l26-34 20 22 14-14 26 26z" fill="#0b6fb4" />
              <circle cx="448" cy="92" r="9" fill="#e9b13c" />
              {/* baseboard + floor */}
              <rect y="306" width="640" height="16" style={{ fill: trim, transition: 'fill 0.6s ease' }} />
              <rect y="322" width="640" height="98" fill="#c98f5a" />
              <path d="M0 352h640M0 386h640" stroke="#a87443" strokeWidth="3" />
              <path d="M120 322v30M300 352v34M470 322v30M560 386v34M60 386v34" stroke="#a87443" strokeWidth="3" />
              {/* rug */}
              <ellipse cx="400" cy="372" rx="200" ry="26" fill="#f7f3e8" opacity="0.9" />
              {/* sofa */}
              <rect x="268" y="214" width="300" height="80" rx="24" fill="#e9b13c" stroke="#12262f" strokeWidth="4" />
              <rect x="248" y="244" width="340" height="70" rx="22" fill="#e9b13c" stroke="#12262f" strokeWidth="4" />
              <rect x="300" y="234" width="110" height="40" rx="14" fill="#d6e7f4" stroke="#12262f" strokeWidth="4" />
              <path d="M272 314v18M564 314v18" stroke="#12262f" strokeWidth="6" strokeLinecap="round" />
              {/* plant */}
              <path d="M590 306h-44l6-46h32z" fill="#0b6fb4" stroke="#12262f" strokeWidth="4" strokeLinejoin="round" />
              <path d="M568 258c-6-30-30-44-30-70 18 10 30 30 30 70zM568 258c4-34 20-56 40-62-2 26-22 40-40 62zM568 258c0-40 4-64-8-96 22 20 18 60 8 96z" fill="#0e7a5f" stroke="#12262f" strokeWidth="3" strokeLinejoin="round" />
              {/* roller mid-stroke */}
              <g className="origin-center">
                <rect x="20" y="150" width="34" height="90" rx="8" fill="#f7f3e8" stroke="#12262f" strokeWidth="4" />
                <rect x="20" y="150" width="34" height="90" rx="8" style={{ fill: color.hex, transition: 'fill 0.6s ease' }} opacity="0.85" />
                <path d="M54 195h12v60h-24v40" fill="none" stroke="#12262f" strokeWidth="5" strokeLinejoin="round" />
                <rect x="34" y="292" width="16" height="22" rx="4" fill="#12262f" />
              </g>
            </svg>
          </div>
          <div
            className={`absolute -bottom-5 left-6 rounded-full border-2 border-ink px-5 py-2 font-display text-lg font-bold shadow-[4px_4px_0_#12262f] transition-colors duration-500 ${isDark(color.hex) ? 'text-cream' : 'text-ink'}`}
            style={{ backgroundColor: color.hex }}
            aria-live="polite"
          >
            {color.name}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Eyebrow className="reveal">Go on, have a play</Eyebrow>
          <h2
            id="playground-heading"
            className="reveal mt-3 text-4xl font-extrabold sm:text-6xl"
          >
            Paint the wall before we do.
          </h2>
          <p className="reveal mt-5 text-lg text-ink-soft">
            Choosing a color is the fun part (and the part most people agonize
            over). Tap a swatch to try it, then book a free consult and we will
            paint big sample boards in your actual light.
          </p>

          <fieldset className="reveal mt-8">
            <legend className="form-label">Wall color</legend>
            <div className="flex flex-wrap gap-3">
              {wallColors.map((swatch) => {
                const selected = swatch.hex === color.hex
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => setColor(swatch)}
                    aria-pressed={selected}
                    className={`group relative h-14 w-14 rounded-2xl border-2 border-ink transition-transform duration-200 hover:-translate-y-1 hover:rotate-[-4deg] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-teal ${selected ? 'scale-110 shadow-[4px_4px_0_#12262f]' : ''}`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span className="sr-only">{swatch.name}</span>
                    {selected && (
                      <svg viewBox="0 0 24 24" className={`absolute inset-0 m-auto h-6 w-6 ${isDark(swatch.hex) ? 'text-cream' : 'text-ink'}`} aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <fieldset className="reveal mt-6">
            <legend className="form-label">Trim</legend>
            <div className="flex gap-3">
              {[
                { name: 'Cream trim', hex: '#f7f3e8' },
                { name: 'Charcoal trim', hex: '#3a3330' },
                { name: 'Sage trim', hex: '#9bb08f' },
              ].map((option) => (
                <button
                  key={option.hex}
                  type="button"
                  aria-pressed={trim === option.hex}
                  onClick={() => setTrim(option.hex)}
                  className={`rounded-full border-2 border-ink px-4 py-2 text-sm font-bold transition-all focus-visible:outline-3 focus-visible:outline-teal ${trim === option.hex ? 'bg-ink text-cream' : 'bg-white hover:bg-paper'}`}
                >
                  <span
                    aria-hidden="true"
                    className="mr-2 inline-block h-3 w-3 rounded-full border border-ink align-middle"
                    style={{ backgroundColor: option.hex }}
                  />
                  {option.name}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="reveal mt-10">
            <Link
              to="/contact"
              search={{ service: 'interior' }}
              className="btn-primary"
            >
              Book a free color consult <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
