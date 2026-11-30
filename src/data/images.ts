/** Source photography lives in public/img. Served directly as static files. */
export const photos = {
  hero: '/img/hero.jpg',
  interior: '/img/interior.jpg',
  exterior: '/img/exterior.jpg',
  deck: '/img/deck.jpg',
  fence: '/img/fence.jpg',
  cabinets: '/img/cabinets.jpg',
  commercial: '/img/commercial.jpg',
  team: '/img/team.jpg',
  frontdoor: '/img/frontdoor.jpg',
  swatches: '/img/swatches.jpg',
} as const

export type PhotoKey = keyof typeof photos

/** Direct static path. Size arguments are kept for call-site compatibility. */
export function cdn(key: PhotoKey, _width?: number, _height?: number) {
  return photos[key]
}

export function srcSet(_key: PhotoKey, _widths: number[], _ratio?: number) {
  return undefined
}
