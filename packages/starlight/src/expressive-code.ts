import type {
  StarlightExpressiveCodeOptions,
  StyleOverrides,
} from '@astrojs/starlight/expressive-code'
import type { StarlightUserConfig } from '@astrojs/starlight/types'
import { createCodeThemes, flavorThemeSelector } from './ec-themes.js'
import type { NightwireStarlightConfig } from './options.js'

/**
 * Expressive Code style settings that point every code-block surface at Nightwire CSS
 * variables, so frames, backgrounds and markers follow the active flavor and accent at runtime.
 * Applied as global style overrides (not inside the theme objects) so user overrides still win.
 */
export const expressiveCodeStyleOverrides = {
  borderRadius: 'var(--nw-radius-lg)',
  borderWidth: '1px',
  borderColor: 'var(--nw-line)',
  codeBackground: 'var(--nw-canvas-sunken)',
  codeForeground: 'var(--nw-fg)',
  codeFontFamily: 'var(--nw-font-mono)',
  codeSelectionBackground: 'color-mix(in oklab, var(--nw-synth) 30%, transparent)',
  gutterBorderColor: 'var(--nw-line)',
  gutterForeground: 'var(--nw-fg-subtle)',
  gutterHighlightForeground: 'var(--nw-fg-muted)',
  uiFontFamily: 'var(--nw-font-sans)',
  uiSelectionBackground: 'var(--nw-selection)',
  uiSelectionForeground: 'var(--nw-fg)',
  focusBorder: 'var(--nw-ring)',
  scrollbarThumbColor: 'var(--nw-line-strong)',
  scrollbarThumbHoverColor: 'var(--nw-line-bright)',
  frames: {
    frameBoxShadowCssValue: 'none',
    editorBackground: 'var(--nw-canvas-sunken)',
    terminalBackground: 'var(--nw-canvas-sunken)',
    editorTabBarBackground: 'var(--nw-panel)',
    editorTabBarBorderColor: 'var(--nw-line)',
    editorTabBarBorderBottomColor: 'var(--nw-line)',
    editorActiveTabBackground: 'var(--nw-canvas-sunken)',
    editorActiveTabForeground: 'var(--nw-fg)',
    editorActiveTabBorderColor: 'transparent',
    editorActiveTabIndicatorTopColor: 'var(--nw-primary)',
    editorActiveTabIndicatorBottomColor: 'transparent',
    terminalTitlebarBackground: 'var(--nw-panel)',
    terminalTitlebarForeground: 'var(--nw-fg-muted)',
    terminalTitlebarBorderBottomColor: 'var(--nw-line)',
    terminalTitlebarDotsForeground: 'var(--nw-fg-faint)',
    terminalTitlebarDotsOpacity: '0.55',
    inlineButtonBackground: 'var(--nw-primary)',
    inlineButtonForeground: 'var(--nw-fg-muted)',
    inlineButtonBorder: 'var(--nw-line-bright)',
    tooltipSuccessBackground: 'var(--nw-success)',
    tooltipSuccessForeground: 'var(--nw-on-success)',
  },
  textMarkers: {
    markBackground: 'color-mix(in oklab, var(--nw-primary) 14%, transparent)',
    markBorderColor: 'var(--nw-primary)',
    insBackground: 'color-mix(in oklab, var(--nw-success) 14%, transparent)',
    insBorderColor: 'var(--nw-success)',
    insDiffIndicatorColor: 'var(--nw-success)',
    delBackground: 'color-mix(in oklab, var(--nw-danger) 14%, transparent)',
    delBorderColor: 'var(--nw-danger)',
    delDiffIndicatorColor: 'var(--nw-danger)',
    lineMarkerLabelColor: 'var(--nw-on-accent)',
  },
} as const satisfies StyleOverrides

/** Shallow merge per style group; every key the user sets wins over ours. */
export function mergeStyleOverrides(
  base: StyleOverrides,
  user: StyleOverrides | undefined,
): StyleOverrides {
  if (user === undefined) return base
  const { frames, textMarkers, ...rest } = user
  return {
    ...base,
    ...rest,
    frames: { ...base.frames, ...frames },
    textMarkers: { ...base.textMarkers, ...textMarkers },
  }
}

/**
 * Expressive Code lifts token colors to 5.5:1 by default. The generated themes already guarantee
 * that on their dimmest code surface, so the render-time floor only needs WCAG AA (4.5:1) and
 * applies to user themes.
 */
export const MIN_SYNTAX_CONTRAST = 4.5

/**
 * Returns the Expressive Code options to hand back to Starlight, or `undefined` when code blocks
 * must stay untouched (plugin option off, or Expressive Code disabled by the user).
 * Every user-provided option, `themes` and style override wins. Everything is JSON data except
 * `themeCssSelector` when the generated themes are used.
 */
export function createExpressiveCodeOptions(
  user: StarlightUserConfig['expressiveCode'],
  config: NightwireStarlightConfig,
): StarlightExpressiveCodeOptions | undefined {
  if (!config.expressiveCode || user === false) return undefined
  const options: StarlightExpressiveCodeOptions = typeof user === 'object' ? user : {}
  return {
    minSyntaxHighlightingColorContrast: MIN_SYNTAX_CONTRAST,
    ...(options.themes === undefined
      ? {
          themes: createCodeThemes(config.flavors.dark),
          useStarlightUiThemeColors: false,
          useStarlightDarkModeSwitch: false,
          useDarkModeMediaQuery: false,
          themeCssSelector: flavorThemeSelector,
        }
      : {}),
    ...options,
    styleOverrides: mergeStyleOverrides(expressiveCodeStyleOverrides, options.styleOverrides),
  }
}
