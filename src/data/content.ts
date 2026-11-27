import type { PhotoKey } from './images'

/**
 * Sample marketing copy. Replace testimonials and stats with the business's
 * real reviews and numbers before launch.
 */
export const stats = [
  { value: '1,284', label: 'rooms repainted' },
  { value: '4.9', label: 'average review score' },
  { value: '5-yr', label: 'workmanship warranty' },
  { value: '48h', label: 'estimate turnaround' },
]

export const steps = [
  {
    n: '01',
    title: 'Free walkthrough',
    body: 'We visit, measure, talk colors and listen to what is bugging you about the space.',
  },
  {
    n: '02',
    title: 'Clear, itemized quote',
    body: 'Within 48 hours you get a written estimate with every surface, coat and product spelled out.',
  },
  {
    n: '03',
    title: 'Prep like we mean it',
    body: 'Covering, patching, sanding, caulking and priming. The unglamorous stuff that makes paint last.',
  },
  {
    n: '04',
    title: 'Paint, polish, walk-through',
    body: 'Two finish coats, a spotless cleanup and a final walk-through with you and a roll of blue tape.',
  },
]

export const testimonials = [
  {
    quote:
      'They talked me out of the beige and into a deep green dining room. Best decision I have made in this house. The crew was in and out in two days and left it cleaner than they found it.',
    name: 'Marisol Okafor',
    detail: 'Interior, three rooms',
  },
  {
    quote:
      'Our deck went from grey and splintery to looking like the day it was built. My kids run around barefoot on it again.',
    name: 'Dev & Hannah Pruitt',
    detail: 'Deck & fence staining',
  },
  {
    quote:
      'We run a busy cafe. They repainted the whole place over two nights and we did not lose a single morning of service.',
    name: 'Tobias Lindqvist',
    detail: 'Commercial, cafe repaint',
  },
  {
    quote:
      'Our kitchen cabinets are a gorgeous navy now and the finish is smooth as glass. Everyone asks if we got new cabinets.',
    name: 'Renata Albescu',
    detail: 'Cabinet refinishing',
  },
]

export const wallColors = [
  { name: 'Bold Coral', hex: '#ee5a36' },
  { name: 'Sunflower', hex: '#f6b733' },
  { name: 'Lagoon Teal', hex: '#12827c' },
  { name: 'Midnight Navy', hex: '#233a5e' },
  { name: 'Sage Porch', hex: '#9bb08f' },
  { name: 'Blush Plaster', hex: '#f2b8a2' },
]

export type GalleryCategory =
  | 'Interior'
  | 'Exterior'
  | 'Decks & Fences'
  | 'Cabinets'
  | 'Commercial'

export const gallery: {
  photo: PhotoKey
  title: string
  location: string
  category: GalleryCategory
  tall?: boolean
}[] = [
  {
    photo: 'interior',
    title: 'Lagoon teal living room',
    location: 'Maple Heights bungalow',
    category: 'Interior',
  },
  {
    photo: 'exterior',
    title: 'Sage craftsman with sunflower door',
    location: 'Linden Avenue',
    category: 'Exterior',
    tall: true,
  },
  {
    photo: 'deck',
    title: 'Cedar-tone deck restoration',
    location: 'Brookside backyard',
    category: 'Decks & Fences',
  },
  {
    photo: 'cabinets',
    title: 'Midnight navy kitchen',
    location: 'Orchard Lane',
    category: 'Cabinets',
    tall: true,
  },
  {
    photo: 'commercial',
    title: 'Terracotta office feature wall',
    location: 'Downtown creative studio',
    category: 'Commercial',
  },
  {
    photo: 'frontdoor',
    title: 'Tomato red front door',
    location: 'Hillcrest brick colonial',
    category: 'Exterior',
  },
  {
    photo: 'fence',
    title: 'Honey-stained privacy fence',
    location: 'Westfield cul-de-sac',
    category: 'Decks & Fences',
  },
  {
    photo: 'team',
    title: 'Cobalt storefront refresh',
    location: 'Main Street bakery',
    category: 'Commercial',
    tall: true,
  },
  {
    photo: 'hero',
    title: 'Bold coral reading nook',
    location: 'Parkview family home',
    category: 'Interior',
  },
]

export const values = [
  {
    title: 'Show up when we say',
    body: 'Start dates are promised in writing. If we are running late, you hear it from us first, not by waiting at the window.',
  },
  {
    title: 'Treat your place like ours',
    body: 'Shoe covers, drop cloths, daily cleanup and a crew lead who knows your name.',
  },
  {
    title: 'Talk straight about price',
    body: 'Itemized quotes, no surprise add-ons, and honest advice even when it means a smaller job.',
  },
  {
    title: 'Stand behind the work',
    body: 'Every project carries a five-year workmanship warranty. If something peels, we come back and fix it.',
  },
]
