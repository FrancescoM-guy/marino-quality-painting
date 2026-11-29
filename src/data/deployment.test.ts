// @vitest-environment node
import { expect, it } from 'vitest'
import config from '../../vite.config'

it('bundles all server dependencies for deployment without runtime package resolution', () => {
  expect(config.ssr?.noExternal).toBe(true)
})