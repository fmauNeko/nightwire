import type { AstroIntegration } from 'astro'
import { buildFlavorScript } from './flavor-script.ts'
import { normalizeOptions } from './options.ts'
import type { NightwireOptions } from './options.ts'

export * from './flavor-script.ts'
export * from './options.ts'
export type { AccentName, FlavorName } from '@nightwire/palette'

export default function nightwire(options: NightwireOptions = {}): AstroIntegration {
  const config = normalizeOptions(options)
  const script = buildFlavorScript(options)
  return {
    name: '@nightwire/astro',
    hooks: {
      'astro:config:setup': ({ injectScript }) => {
        injectScript('head-inline', script)
        if (config.css) injectScript('page-ssr', 'import "@nightwire/css";')
      },
    },
  }
}
