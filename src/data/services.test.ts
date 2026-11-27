import { describe, expect, it } from 'vitest'
import { findService, services } from './services'
import { gallery } from './content'
import { photos } from './images'

describe('services', () => {
  it('has unique ids', () => {
    const ids = services.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('finds services by exact id only', () => {
    expect(findService('interior')?.name).toBe('Interior Painting')
    expect(findService('Interior')).toBeUndefined()
    expect(findService('nope')).toBeUndefined()
  })

  it('only references photos that exist', () => {
    for (const s of services) {
      expect(photos[s.photo]).toBeDefined()
      expect(photos[s.secondaryPhoto]).toBeDefined()
    }
    for (const item of gallery) expect(photos[item.photo]).toBeDefined()
  })
})
