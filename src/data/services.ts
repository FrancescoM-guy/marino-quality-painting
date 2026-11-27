import type { PhotoKey } from './images'

export type Accent = 'coral' | 'sun' | 'teal' | 'navy'

/** Literal class names so Tailwind can see them at build time. */
export const accentClasses: Record<
  Accent,
  { bg: string; text: string; soft: string; softText: string; hex: string }
> = {
  coral: {
    bg: 'bg-coral',
    text: 'text-coral',
    soft: 'bg-blush',
    softText: 'text-blush',
    hex: '#ee5a36',
  },
  sun: {
    bg: 'bg-sun',
    text: 'text-sun',
    soft: 'bg-paper',
    softText: 'text-paper',
    hex: '#f6b733',
  },
  teal: {
    bg: 'bg-teal',
    text: 'text-teal',
    soft: 'bg-mint',
    softText: 'text-mint',
    hex: '#12827c',
  },
  navy: {
    bg: 'bg-navy',
    text: 'text-navy',
    soft: 'bg-mint',
    softText: 'text-mint',
    hex: '#233a5e',
  },
}

export type Service = {
  id: string
  name: string
  navLabel: string
  audience: 'Residential' | 'Commercial' | 'Residential & Commercial'
  accent: Accent
  photo: PhotoKey
  secondaryPhoto: PhotoKey
  short: string
  headline: string
  intro: string
  includes: string[]
  highlights: { title: string; body: string }[]
  faqs: { q: string; a: string }[]
  typicalTimeline: string
}

export const services: Service[] = [
  {
    id: 'interior',
    name: 'Interior Painting',
    navLabel: 'Interior',
    audience: 'Residential & Commercial',
    accent: 'teal',
    photo: 'interior',
    secondaryPhoto: 'swatches',
    short:
      'Walls, ceilings, trim and doors with sharp cut lines and zero mess left behind.',
    headline: 'Rooms that feel brand new by dinnertime.',
    intro:
      'From a single accent wall to every room in the house, our interior crews move furniture, protect floors, patch and sand, then lay down smooth, even coats. We tidy up each evening so you can keep living in your home while we work.',
    includes: [
      'Walls, ceilings, crown molding and baseboards',
      'Doors, door frames and window casings',
      'Drywall patching, crack repair and sanding',
      'Stairwells, railings and spindles',
      'Accent walls, stripes and color blocking',
      'Low-odor, zero-VOC paints on request',
    ],
    highlights: [
      {
        title: 'Furniture in, furniture out',
        body: 'We move it, cover it and put it back where it was. Floors get rosin paper and drop cloths, never plastic sheeting you can slip on.',
      },
      {
        title: 'Lines you could rule with',
        body: 'Hand-cut edges along ceilings and trim, so there is no tape bleed and no wobbly corners.',
      },
      {
        title: 'Clean every evening',
        body: 'Brushes washed, rooms vacuumed, outlet covers back on. You come home to a calm house, not a job site.',
      },
    ],
    faqs: [
      {
        q: 'Do I need to move out while you paint?',
        a: 'No. We work room by room and keep a clear path through the house. Most families stay put the whole time.',
      },
      {
        q: 'Can you help me pick colors?',
        a: 'Yes. Every interior project includes a free color consult with large painted sample boards you can see in your own light.',
      },
      {
        q: 'How long does a typical room take?',
        a: 'An average bedroom takes one day including prep. A full three-bedroom home usually takes four to six days.',
      },
    ],
    typicalTimeline: '1 day per room',
  },
  {
    id: 'exterior',
    name: 'Exterior Painting',
    navLabel: 'Exterior',
    audience: 'Residential & Commercial',
    accent: 'coral',
    photo: 'exterior',
    secondaryPhoto: 'frontdoor',
    short:
      'Siding, trim, shutters and front doors, prepped to stand up to sun, rain and frost.',
    headline: 'Curb appeal that stops the dog walkers.',
    intro:
      'A great exterior job is mostly prep. We power wash, scrape, sand, caulk and prime bare wood before a single drop of topcoat goes on, then finish with premium paints chosen for your climate.',
    includes: [
      'Wood, vinyl, fiber cement and stucco siding',
      'Trim, fascia, soffits and gutters',
      'Front doors, garage doors and shutters',
      'Brick and masonry painting',
      'Power washing and mildew treatment',
      'Wood rot repair and carpentry touch-ups',
    ],
    highlights: [
      {
        title: 'Prep is the whole game',
        body: 'Loose paint scraped, gaps caulked, bare wood spot-primed. That is what keeps a paint job from peeling in year two.',
      },
      {
        title: 'Weather-wise scheduling',
        body: 'We watch the forecast like hawks and only paint when temperature and humidity are in the right window for curing.',
      },
      {
        title: 'Landscaping respected',
        body: 'Shrubs are tied back, beds are covered and every paint chip is raked up before we leave.',
      },
    ],
    faqs: [
      {
        q: 'How often should a house be repainted?',
        a: 'Most exteriors need a repaint every 7 to 10 years. Sun-facing walls and trim may need attention sooner.',
      },
      {
        q: 'Do I need to be home?',
        a: 'Not at all. We just need access to an outdoor water tap and an outlet, and a heads up about pets.',
      },
      {
        q: 'What happens if it rains?',
        a: 'We pause, protect wet surfaces and pick back up once things dry out. Rain days never get billed.',
      },
    ],
    typicalTimeline: '3 – 7 days for most homes',
  },
  {
    id: 'decks-fences',
    name: 'Deck & Fence Staining',
    navLabel: 'Decks & Fences',
    audience: 'Residential',
    accent: 'sun',
    photo: 'deck',
    secondaryPhoto: 'fence',
    short:
      'Cleaning, brightening and staining that brings tired, grey wood back to life.',
    headline: 'Barefoot-ready decks, all summer long.',
    intro:
      'Grey, splintery wood is not a lost cause. We deep clean, brighten and sand your deck, fence or pergola, then apply penetrating stains and sealers that protect against UV and moisture while showing off the grain.',
    includes: [
      'Deck cleaning, brightening and sanding',
      'Transparent, semi-transparent and solid stains',
      'Fences, gates and privacy screens',
      'Pergolas, gazebos and railings',
      'Loose board and nail-pop fixes',
      'Annual maintenance coats',
    ],
    highlights: [
      {
        title: 'Wood brightener first',
        body: 'Brightening opens the grain and neutralizes old cleaners so new stain soaks in deep instead of sitting on top.',
      },
      {
        title: 'Stain samples on your boards',
        body: 'We test two or three tones right on your wood, because cedar, pine and pressure-treated all take color differently.',
      },
      {
        title: 'Back on the deck in 48 hours',
        body: 'Most decks are ready for bare feet in a day and patio furniture in two.',
      },
    ],
    faqs: [
      {
        q: 'Stain or paint for my deck?',
        a: 'We usually recommend a penetrating stain. It wears gradually instead of peeling, and recoats are much easier.',
      },
      {
        q: 'Can you stain a brand new deck?',
        a: 'Yes, though pressure-treated lumber should dry out for a few weeks first. We can test moisture and tell you when it is ready.',
      },
      {
        q: 'How long does deck stain last?',
        a: 'Horizontal surfaces usually need a maintenance coat every 2 to 3 years. Fences and railings last longer.',
      },
    ],
    typicalTimeline: '1 – 3 days',
  },
  {
    id: 'cabinets',
    name: 'Cabinet Refinishing',
    navLabel: 'Cabinets',
    audience: 'Residential',
    accent: 'navy',
    photo: 'cabinets',
    secondaryPhoto: 'swatches',
    short:
      'A factory-smooth sprayed finish on kitchen and bath cabinets, for a fraction of replacement cost.',
    headline: 'A new kitchen, minus the renovation.',
    intro:
      'Swapping out cabinets is expensive and messy. Refinishing gives you the same wow for a fraction of the cost. We remove doors and drawer fronts, degrease, sand, prime and spray them in our shop for a durable, furniture-grade finish.',
    includes: [
      'Kitchen and bathroom cabinets',
      'Built-ins, bookcases and vanities',
      'Shop-sprayed doors and drawer fronts',
      'Bonding primers for laminate and thermofoil',
      'New hardware installation',
      'Two-tone and island accent colors',
    ],
    highlights: [
      {
        title: 'Sprayed, not rolled',
        body: 'Doors are finished in our spray booth, so you get a smooth, brush-mark-free surface like the factory.',
      },
      {
        title: 'Kitchen usable throughout',
        body: 'Cabinet boxes are done on site in a day or two while doors are in the shop. Your fridge and sink stay in action.',
      },
      {
        title: 'Built for daily abuse',
        body: 'We use hard-curing urethane enamels that stand up to scrubbing, steam and small hands.',
      },
    ],
    faqs: [
      {
        q: 'How long does cabinet refinishing take?',
        a: 'Most kitchens take 5 to 7 working days from door removal to final reinstall.',
      },
      {
        q: 'Can you paint laminate cabinets?',
        a: 'Often, yes. We use specialized bonding primers. We will check your cabinets during the estimate and be straight with you.',
      },
      {
        q: 'Will the finish chip?',
        a: 'Our enamels cure very hard. Like any finish, it can chip from a direct hit, which is why we leave you a labeled touch-up kit.',
      },
    ],
    typicalTimeline: '5 – 7 days for most kitchens',
  },
  {
    id: 'commercial',
    name: 'Commercial Painting',
    navLabel: 'Commercial',
    audience: 'Commercial',
    accent: 'teal',
    photo: 'commercial',
    secondaryPhoto: 'team',
    short:
      'Offices, retail, restaurants and multi-unit buildings, painted around your business hours.',
    headline: 'Fresh paint, zero downtime.',
    intro:
      'Your business cannot close for a week because the walls need paint. Our commercial crews work nights, weekends and in phases so customers and staff barely notice we were there, except for how good everything looks.',
    includes: [
      'Offices, lobbies and corridors',
      'Retail storefronts and restaurants',
      'Apartment turnovers and HOA communities',
      'Warehouses and light industrial spaces',
      'Line striping and safety markings',
      'Epoxy floor coatings',
    ],
    highlights: [
      {
        title: 'After-hours crews',
        body: 'Evening, overnight and weekend scheduling keeps your doors open and your team productive.',
      },
      {
        title: 'One point of contact',
        body: 'A dedicated project lead coordinates with your facilities team, property manager or general contractor.',
      },
      {
        title: 'Fully insured and documented',
        body: 'Certificates of insurance, safety plans and lien waivers are ready before day one.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with property managers?',
        a: 'Yes. We handle recurring turnover work and multi-building repaints with consistent pricing and scheduling.',
      },
      {
        q: 'Can you work around tenants?',
        a: 'Absolutely. We phase work floor by floor or suite by suite and post clear notices ahead of time.',
      },
      {
        q: 'Do you provide maintenance plans?',
        a: 'We offer annual touch-up plans that keep high-traffic areas looking sharp between full repaints.',
      },
    ],
    typicalTimeline: 'Phased around your schedule',
  },
]

export function findService(id: string) {
  return services.find((service) => service.id === id)
}
