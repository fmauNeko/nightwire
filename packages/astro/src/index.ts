import type { AstroIntegration } from 'astro'
import { buildFlavorScript } from './flavor-script.ts'
import { normalizeOptions } from './options.ts'
import type { NyxwireOptions } from './options.ts'

export * from './flavor-script.ts'
export * from './options.ts'
export type { AccentName, DarkFlavorName, FlavorName } from '@nyxwire/palette'

const stylesheet = {
  full: 'import "@nyxwire/css";',
  tokens: 'import "@nyxwire/css/tokens.css";\nimport "@nyxwire/css/fonts.css";',
} as const

export default function nyxwire(options: NyxwireOptions = {}): AstroIntegration {
  const config = normalizeOptions(options)
  const script = buildFlavorScript(options)
  return {
    name: '@nyxwire/astro',
    hooks: {
      'astro:config:setup': ({ injectScript }) => {
        injectScript('head-inline', script)
        if (config.styles !== false) injectScript('page-ssr', stylesheet[config.styles])
      },
    },
  }
}
