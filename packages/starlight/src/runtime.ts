import { FLAVOR_CHANGE_EVENT, FLAVOR_STORAGE_KEY, buildFlavorScript } from '@nightwire/astro'
import { palette } from '@nightwire/palette'
import type { AstroIntegration } from 'astro'
import type { NightwireStarlightConfig } from './options.js'
import { starlightThemeBridge } from './theme-bridge.js'
import type { StarlightThemeBridgeConfig } from './theme-bridge.js'

/** Virtual module read by the ThemeProvider override. */
export const RUNTIME_MODULE_ID = 'virtual:nightwire/starlight-runtime'
/** Starlight's own localStorage key for its dark/light/auto select. */
export const STARLIGHT_THEME_STORAGE_KEY = 'starlight-theme'

export type StarlightThemeRuntime = {
  /** Inline no-FOUC script: flavor runtime followed by the Starlight bridge. */
  readonly script: string
  /** Initial `<meta name="theme-color">` (configured dark flavor base); the runtime updates it. */
  readonly themeColor: string
}

export function buildThemeProviderScript(config: NightwireStarlightConfig): string {
  const bridge = {
    dark: config.flavors.dark,
    light: config.flavors.light,
    storageKey: FLAVOR_STORAGE_KEY,
    legacyKey: STARLIGHT_THEME_STORAGE_KEY,
    changeEvent: FLAVOR_CHANGE_EVENT,
  } satisfies StarlightThemeBridgeConfig
  const runtime = buildFlavorScript({
    flavors: config.flavors,
    defaultFlavor: config.defaultFlavor,
    accent: config.accent ?? undefined,
  })
  const serialized = JSON.stringify(bridge).replace(/</g, '\\u003c')
  return `${runtime}\n(${starlightThemeBridge.toString()})(${serialized});`
}

export function createThemeRuntime(config: NightwireStarlightConfig): StarlightThemeRuntime {
  return {
    script: buildThemeProviderScript(config),
    themeColor:
      palette[config.defaultFlavor === 'auto' ? config.flavors.dark : config.defaultFlavor].base,
  }
}

/** Astro integration exposing the runtime to the ThemeProvider through a Vite virtual module. */
export function createRuntimeIntegration(config: NightwireStarlightConfig): AstroIntegration {
  const resolvedId = `\0${RUNTIME_MODULE_ID}`
  const code = `export default ${JSON.stringify(createThemeRuntime(config))};`
  return {
    name: '@nightwire/starlight/runtime',
    hooks: {
      'astro:config:setup': ({ updateConfig }) => {
        updateConfig({
          vite: {
            plugins: [
              {
                name: 'nightwire-starlight-runtime',
                resolveId: (id: string) => (id === RUNTIME_MODULE_ID ? resolvedId : undefined),
                load: (id: string) => (id === resolvedId ? code : undefined),
              },
            ],
          },
        })
      },
    },
  }
}
