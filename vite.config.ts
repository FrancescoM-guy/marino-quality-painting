import { createReadStream, existsSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { defineConfig, type Plugin, type ViteDevServer } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const NETLIFY_BUILD = Boolean(process.env.NETLIFY)

// The Netlify plugin statically pulls in @netlify/zip-it-and-ship-it, whose
// module-level code throws when a sandboxed dev server evaluates this config
// ("Cannot set property caches of #<Window>"). Load it only for real Netlify
// builds, where the NETLIFY environment variable is set, so the local preview
// and tests never evaluate that chain.
const netlifyPlugins = NETLIFY_BUILD
  ? [(await import('@netlify/vite-plugin-tanstack-start')).default]
  : []

const IMAGE_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}

// Every photo is served through the Netlify Image CDN, which only exists on a
// deployed Netlify site. Locally that URL 404s and the page shows broken
// images, so hand back the source file from public/img instead. The resize
// parameters are ignored: the original is correct, just not resized.
function localImageCdn(): Plugin {
  return {
    name: 'local-image-cdn',
    configureServer(server: ViteDevServer) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? '', 'http://localhost')
        if (url.pathname !== '/.netlify/images') return next()

        const requested = url.searchParams.get('url') ?? ''
        const safe = normalize(requested).replace(/^(\.\.[/\\])+/, '')
        if (!safe.startsWith('/img/')) return next()

        const file = join(server.config.root, 'public', safe)
        if (!existsSync(file)) return next()

        res.setHeader(
          'Content-Type',
          IMAGE_TYPES[extname(file)] ?? 'application/octet-stream',
        )
        res.setHeader('Cache-Control', 'no-store')
        createReadStream(file).pipe(res)
      })
    },
  }
}

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  // Lovable's server runtime cannot resolve npm packages after deployment.
  // Include React and every other dependency in the server bundle.
  // Lovable runs the server on Cloudflare Workers, where bundled CommonJS
  // `require('crypto')` shims crash at startup. Pick the worker builds of
  // React and friends instead. Netlify runs Node, so it keeps the default.
  ssr: { noExternal: true, ...(NETLIFY_BUILD ? {} : { target: 'webworker' as const }) },
  plugins: [
    ...(NETLIFY_BUILD ? [] : [localImageCdn()]),
    tailwindcss(),
    ...netlifyPlugins,
    tanstackStart(),
    viteReact(),
  ],
})

export default config
