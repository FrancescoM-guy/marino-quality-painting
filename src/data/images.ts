/** Source photography lives in public/img. Always serve it through the Netlify Image CDN. */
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

export function cdn(key: PhotoKey, width: number, height?: number) {
  const params = new URLSearchParams({
    url: photos[key],
    w: String(width),
    fm: 'webp',
    q: '78',
  })
  if (height) {
    params.set('h', String(height))
    params.set('fit', 'cover')
  }
  return `/.netlify/images?${params.toString()}`
}

export function srcSet(key: PhotoKey, widths: number[], ratio?: number) {
  return widths
    .map(
      (w) =>
        `${cdn(key, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`,
    )
    .join(', ')
}
