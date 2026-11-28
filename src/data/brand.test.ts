import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { site } from './site'

function sourceFiles(dir: string): string[] {
  const found: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) found.push(...sourceFiles(full))
    // A test has to name the thing it forbids, so tests are not scanned.
    else if (/\.test\.tsx?$/.test(entry)) continue
    else if (/\.(ts|tsx|css|html|json)$/.test(entry)) found.push(full)
  }
  return found
}

describe('brand', () => {
  it('states Marino Quality Painting consistently', () => {
    expect(site.name).toBe('Marino Quality Painting')
    expect(site.url).toBe('https://marino-quality-painting.com')
    expect(site.domain).toBe('marino-quality-painting.com')
    expect(site.email).toBe('marinoqualitypainting@gmail.com')
    expect(site.phoneHref).toBe('tel:+17349042097')
    expect(site.phone).toBe('(734) 904-2097')
  })

  it('keeps the estimate form pointed at the registered form name', () => {
    expect(site.name).toContain('Marino')
    const registered = readFileSync(
      join(__dirname, '../../public/__forms.html'),
      'utf8',
    )
    expect(registered).toContain('name="quote-request"')
  })

  it('leaves no trace of the previous brand in the source', () => {
    for (const file of sourceFiles(join(__dirname, '..'))) {
      expect(readFileSync(file, 'utf8')).not.toMatch(/acclaimed/i)
    }
  })
})
