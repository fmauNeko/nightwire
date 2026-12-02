import type { AstroIntegration } from 'astro'
import { buildFlavorScript } from './flavor-script.ts'
import { normalizeOptions } from './options.ts'
import type { NightwireOptions } from './options.ts'

export * from './flavor-script.ts'
export * from './options.ts'
export type { AccentName, DarkFlavorName, FlavorName } from '@nightwire/palette'

const stylesheet = {
  full: 'import "@nightwire/css";',
  tokens: 'import "@nightwire/css/tokens.css";\nimport "@nightwire/css/fonts.css";',
} as const

export default function nightwire(options: NightwireOptions = {}): AstroIntegration {
  const config = normalizeOptions(options)
  const script = buildFlavorScript(options)
  return {
    name: '@nightwire/astro',
    hooks: {
      'astro:config:setup': ({ injectScript }) => {
        injectScript('head-inline', script)
        if (config.styles !== false) injectScript('page-ssr', stylesheet[config.styles])
      },
    },
  }
}
