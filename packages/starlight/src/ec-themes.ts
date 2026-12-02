import { ExpressiveCodeTheme } from '@expressive-code/core'
import { defaultFlavor, flavorMeta, flavorNames, palette, syntaxRoles } from '@nightwire/palette'
import type { ColorName, DarkFlavorName, FlavorName } from '@nightwire/palette'

type SyntaxRoleName = keyof typeof syntaxRoles
export type TokenRoleName = Exclude<SyntaxRoleName, 'editor-bg' | 'selection' | 'line-highlight'>

export type ExpressiveCodeTokenColor = {
  readonly name: string
  readonly scope: readonly string[]
  readonly settings: { readonly foreground?: string; readonly fontStyle?: string }
}

/** A VS Code / TextMate theme object: plain JSON, accepted by Expressive Code and Shiki. */
export type NightwireExpressiveCodeTheme = {
  readonly name: string
  readonly type: 'dark' | 'light'
  readonly colors: Readonly<Record<string, string>>
  readonly tokenColors: readonly ExpressiveCodeTokenColor[]
}

/** TextMate scopes per palette syntax role (contract §6.4). More specific scopes win in Shiki. */
export const TOKEN_SCOPES = {
  keyword: [
    'keyword',
    'keyword.control',
    'keyword.other',
    'keyword.operator.new',
    'keyword.operator.expression',
    'keyword.operator.wordlike',
    'keyword.operator.logical.python',
    'variable.language',
  ],
  storage: ['storage', 'storage.type'],
  modifier: ['storage.modifier', 'keyword.other.modifier'],
  string: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'],
  number: ['constant.numeric', 'keyword.other.unit'],
  constant: [
    'constant',
    'constant.other',
    'constant.character',
    'variable.other.constant',
    'variable.other.enummember',
    'support.constant',
  ],
  boolean: ['constant.language', 'constant.language.boolean'],
  null: [
    'constant.language.null',
    'constant.language.undefined',
    'constant.language.nil',
    'constant.language.none',
  ],
  function: ['entity.name.function', 'support.function', 'variable.function'],
  method: ['entity.name.function.member', 'meta.method-call entity.name.function'],
  type: [
    'entity.name.type',
    'support.type',
    'support.type.primitive',
    'entity.name.type.parameter',
  ],
  class: ['entity.name.class', 'support.class', 'entity.other.inherited-class'],
  interface: ['entity.name.type.interface'],
  enum: ['entity.name.type.enum'],
  namespace: ['entity.name.namespace', 'entity.name.type.module', 'entity.name.scope-resolution'],
  variable: ['variable', 'variable.other', 'variable.other.readwrite', 'meta.definition.variable'],
  parameter: ['variable.parameter', 'meta.parameter'],
  property: [
    'variable.other.property',
    'variable.other.object.property',
    'support.variable.property',
    'meta.object-literal.key',
    'support.type.property-name',
    'entity.name.tag.yaml',
  ],
  tag: ['entity.name.tag'],
  attribute: ['entity.other.attribute-name'],
  operator: ['keyword.operator', 'punctuation.separator.key-value'],
  punctuation: [
    'punctuation',
    'punctuation.separator',
    'punctuation.terminator',
    'punctuation.accessor',
    'punctuation.definition.tag',
    'meta.brace',
  ],
  comment: ['comment', 'punctuation.definition.comment', 'string.comment'],
  regex: ['string.regexp'],
  escape: [
    'constant.character.escape',
    'punctuation.definition.template-expression',
    'punctuation.section.embedded',
  ],
  decorator: [
    'meta.decorator',
    'entity.name.function.decorator',
    'punctuation.decorator',
    'storage.type.annotation',
  ],
  'markup-heading': ['markup.heading', 'entity.name.section.markdown'],
  'markup-link': ['markup.underline.link', 'string.other.link', 'markup.link'],
  inserted: ['markup.inserted', 'meta.diff.header.to-file', 'punctuation.definition.inserted'],
  deleted: [
    'markup.deleted',
    'meta.diff.header.from-file',
    'punctuation.definition.deleted',
    'invalid',
    'invalid.illegal',
  ],
  changed: ['markup.changed', 'meta.diff.range', 'punctuation.definition.changed'],
} as const satisfies Readonly<Record<TokenRoleName, readonly string[]>>

const FONT_STYLE_RULES: readonly ExpressiveCodeTokenColor[] = [
  { name: 'markup-bold', scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
  { name: 'markup-italic', scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
  {
    name: 'markup-strikethrough',
    scope: ['markup.strikethrough'],
    settings: { fontStyle: 'strikethrough' },
  },
]

function isTokenRole(role: string): role is TokenRoleName {
  return Object.hasOwn(TOKEN_SCOPES, role)
}

function withAlpha(hex: string, opacity: number): string {
  return `${hex}${Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0')}`
}

/**
 * Builds a VS Code theme from one flavor. Dark flavors share their accents, so a dark theme only
 * differs in its neutral editor colors; code-block surfaces are re-pointed to CSS variables by
 * `expressiveCodeStyleOverrides`, which keeps them in sync with the active flavor at runtime.
 */
export function createExpressiveCodeTheme(flavorName: FlavorName): NightwireExpressiveCodeTheme {
  const colors = palette[flavorName]
  const { dark } = flavorMeta[flavorName]
  const color = (name: ColorName): string => colors[name]
  const role = (name: SyntaxRoleName): string => color(syntaxRoles[name].color)
  const selection = withAlpha(role('selection'), syntaxRoles.selection.opacity)
  const ansiBlack = dark ? color('surface1') : color('subtext1')
  const ansiWhite = dark ? color('subtext1') : color('surface2')
  const tokenColors = Object.keys(syntaxRoles)
    .filter(isTokenRole)
    .map((name): ExpressiveCodeTokenColor => {
      const spec = syntaxRoles[name]
      return {
        name,
        scope: TOKEN_SCOPES[name],
        settings: {
          foreground: color(spec.color),
          ...('fontStyle' in spec ? { fontStyle: spec.fontStyle } : {}),
        },
      }
    })
  return {
    name: `nightwire-${flavorName}`,
    type: dark ? 'dark' : 'light',
    colors: {
      'editor.background': role('editor-bg'),
      'editor.foreground': color('text'),
      'editor.selectionBackground': selection,
      'editor.lineHighlightBackground': role('line-highlight'),
      'editorCursor.foreground': color('indigo'),
      'editorLineNumber.foreground': color('subtext0'),
      'editorLineNumber.activeForeground': color('subtext0'),
      'editorIndentGuide.background1': color('surface1'),
      'editorGroupHeader.tabsBackground': color('mantle'),
      'editorGroupHeader.tabsBorder': color('overlay0'),
      'tab.activeBackground': role('editor-bg'),
      'tab.activeForeground': color('text'),
      'tab.activeBorder': role('editor-bg'),
      'tab.activeBorderTop': color('indigo'),
      'tab.inactiveBackground': color('mantle'),
      'tab.inactiveForeground': color('subtext0'),
      'titleBar.activeBackground': color('mantle'),
      'titleBar.activeForeground': color('subtext1'),
      'titleBar.border': color('overlay0'),
      'terminal.background': role('editor-bg'),
      'terminal.foreground': color('text'),
      'terminal.ansiBlack': ansiBlack,
      'terminal.ansiRed': color('alarm'),
      'terminal.ansiGreen': color('matrix'),
      'terminal.ansiYellow': color('volt'),
      'terminal.ansiBlue': color('arc'),
      'terminal.ansiMagenta': color('indigo'),
      'terminal.ansiCyan': color('ice'),
      'terminal.ansiWhite': ansiWhite,
      'terminal.ansiBrightBlack': dark ? color('overlay1') : color('overlay2'),
      'terminal.ansiBrightRed': color('flare'),
      'terminal.ansiBrightGreen': color('matrix'),
      'terminal.ansiBrightYellow': color('circuit'),
      'terminal.ansiBrightBlue': color('steel'),
      'terminal.ansiBrightMagenta': color('synth'),
      'terminal.ansiBrightCyan': color('ice'),
      'terminal.ansiBrightWhite': dark ? color('text') : color('overlay0'),
      focusBorder: color('indigo'),
      'scrollbarSlider.background': withAlpha(color('overlay1'), 0.4),
      'scrollbarSlider.hoverBackground': withAlpha(color('overlay2'), 0.6),
      'menu.selectionBackground': selection,
      'menu.selectionForeground': color('text'),
      'textLink.foreground': color('arc'),
      'widget.shadow': withAlpha(color('crust'), 0.6),
    },
    tokenColors: [...tokenColors, ...FONT_STYLE_RULES],
  }
}

/** Raw dark theme built from Nocturne neutrals and the accents shared by every dark flavor. */
export const nightwireDark: NightwireExpressiveCodeTheme = createExpressiveCodeTheme('nocturne')
/** Raw light theme built from Lumen. */
export const nightwireLight: NightwireExpressiveCodeTheme = createExpressiveCodeTheme('lumen')

/**
 * Rendered theme for one flavor: syntax ink is lifted to 5.5:1 on the dimmer of the two code
 * surfaces (line highlight in dark flavors, editor background in Lumen). Raw themes stay untouched.
 */
export function createCodeTheme(flavor: FlavorName) {
  const { tokenColors, ...raw } = createExpressiveCodeTheme(flavor)
  const theme = new ExpressiveCodeTheme({
    ...raw,
    tokenColors: tokenColors.map(({ scope, ...rule }) => ({ ...rule, scope: [...scope] })),
  })
  const colors = palette[flavor]
  const weakestBackground = flavorMeta[flavor].dark
    ? colors[syntaxRoles['line-highlight'].color]
    : colors[syntaxRoles['editor-bg'].color]
  theme.ensureMinSyntaxHighlightingColorContrast(5.5, weakestBackground)
  // Starlight may load a different copy of Expressive Code, so hand it plain data.
  return { name: theme.name, type: theme.type, colors: theme.colors, settings: theme.settings }
}

/** One rendered theme per flavor, the configured dark flavor first (Expressive Code's base theme). */
export function createCodeThemes(
  dark: DarkFlavorName = defaultFlavor === 'lumen' ? 'nocturne' : defaultFlavor,
) {
  return [dark, ...flavorNames.filter((flavor) => flavor !== dark)].map(createCodeTheme)
}

/** Scopes each generated theme to `[data-flavor]`; any other theme gets no selector. */
export function flavorThemeSelector(theme: { readonly name: string }): string | false {
  const flavor = flavorNames.find((id) => theme.name === `nightwire-${id}`)
  return flavor ? `[data-flavor='${flavor}']` : false
}
