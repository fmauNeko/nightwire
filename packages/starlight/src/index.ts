import type { StarlightPlugin } from '@astrojs/starlight/types'
import { buildFlavorScript } from '@nightwire/astro'
import { createCodeThemes, flavorThemeSelector } from './ec-themes.ts'
import { normalizeOptions } from './options.ts'
import type { NightwireStarlightOptions } from './options.ts'

export type { NightwireStarlightOptions } from './options.ts'

const name = '@nightwire/starlight'

export default function nightwire(options: NightwireStarlightOptions = {}): StarlightPlugin {
  const script = buildFlavorScript(normalizeOptions(options))

  return {
    name,
    hooks: {
      'config:setup': async ({ config, updateConfig }) => {
        updateConfig({
          customCss: [
            '@nightwire/css/tokens.css',
            '@nightwire/css/fonts.css',
            `${name}/styles.css`,
            ...(config.customCss ?? []),
          ],
          components: {
            ...config.components,
            ThemeProvider: `${name}/components/ThemeProvider.astro`,
            ThemeSelect: `${name}/components/ThemeSelect.astro`,
          },
          head: [
            { tag: 'script', attrs: { 'data-nightwire-flavor': true }, content: script },
            ...(config.head ?? []),
          ],
          expressiveCode:
            config.expressiveCode === false
              ? false
              : {
                  ...(typeof config.expressiveCode === 'object' ? config.expressiveCode : {}),
                  themes: createCodeThemes(),
                  useStarlightUiThemeColors: false,
                  useStarlightDarkModeSwitch: false,
                  useDarkModeMediaQuery: false,
                  themeCssSelector: flavorThemeSelector,
                },
        })
      },
    },
  }
}
