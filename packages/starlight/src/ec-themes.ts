import { ExpressiveCodeTheme } from '@expressive-code/core'
import { defaultFlavor, flavorMeta, flavorNames, palette, syntaxRoles } from '@nightwire/palette'
import type { FlavorName, SyntaxRoleName } from '@nightwire/palette'

const scopes = {
  keyword: ['keyword', 'keyword.control'],
  storage: ['storage'],
  modifier: ['storage.modifier'],
  string: ['string'],
  number: ['constant.numeric'],
  constant: ['constant.language', 'constant.other', 'variable.other.constant'],
  boolean: ['constant.language.boolean', 'constant.language.true', 'constant.language.false'],
  null: ['constant.language.null', 'constant.language.undefined', 'constant.language.nil'],
  function: ['entity.name.function', 'support.function'],
  method: [
    'entity.name.function.member',
    'variable.function',
    'meta.method-call entity.name.function',
  ],
  type: ['entity.name.type', 'support.type'],
  class: ['entity.name.type.class', 'entity.name.class', 'support.class'],
  interface: ['entity.name.type.interface'],
  enum: ['entity.name.type.enum', 'variable.other.enummember'],
  namespace: ['entity.name.namespace', 'entity.name.scope-resolution'],
  variable: ['variable'],
  parameter: ['variable.parameter'],
  property: ['variable.other.property', 'support.variable.property', 'support.type.property-name'],
  tag: ['entity.name.tag'],
  attribute: ['entity.other.attribute-name'],
  operator: ['keyword.operator'],
  punctuation: ['punctuation'],
  comment: ['comment', 'punctuation.definition.comment'],
  regex: ['string.regexp'],
  escape: ['constant.character.escape'],
  decorator: [
    'meta.decorator entity.name.function',
    'entity.name.function.decorator',
    'meta.annotation',
  ],
  'markup-heading': ['markup.heading', 'markup.heading entity.name.section'],
  'markup-link': ['markup.underline.link', 'string.other.link'],
  inserted: ['markup.inserted'],
  deleted: ['markup.deleted'],
  changed: ['markup.changed'],
} satisfies Record<Exclude<SyntaxRoleName, 'editor-bg' | 'selection' | 'line-highlight'>, string[]>

const frameContrast = 5.5

export function createCodeTheme(flavor: FlavorName) {
  const colors = palette[flavor]
  const dark = flavorMeta[flavor].dark
  const background = colors[syntaxRoles['editor-bg'].color]
  const highlight = colors[syntaxRoles['line-highlight'].color]
  const selection = syntaxRoles.selection
  const alpha = Math.round(selection.opacity * 255)
    .toString(16)
    .padStart(2, '0')
  const theme = new ExpressiveCodeTheme({
    name: `nightwire-${flavor}`,
    type: dark ? 'dark' : 'light',
    colors: {
      'editor.background': background,
      'editor.foreground': colors[syntaxRoles.variable.color],
      'editor.selectionBackground': `${colors[selection.color]}${alpha}`,
      'editor.lineHighlightBackground': highlight,
      'editorLineNumber.foreground': colors.subtext0,
      'editorLineNumber.activeForeground': colors.text,
      'editorWidget.border': colors.overlay1,
      'editorGroupHeader.tabsBackground': colors.mantle,
      'editorGroupHeader.tabsBorder': colors.overlay1,
      'tab.activeBackground': highlight,
      'tab.activeForeground': colors.text,
      'tab.activeBorderTop': colors.indigo,
      'titleBar.activeBackground': colors.mantle,
      'titleBar.activeForeground': colors.text,
      'titleBar.border': colors.overlay1,
      'terminal.background': background,
      'terminal.foreground': colors.text,
    },
    settings: (Object.keys(scopes) as (keyof typeof scopes)[]).map((role) => {
      const syntax = syntaxRoles[role]
      return {
        name: role,
        scope: scopes[role],
        settings: {
          foreground: colors[syntax.color],
          ...('fontStyle' in syntax ? { fontStyle: syntax.fontStyle } : {}),
        },
      }
    }),
  })

  // The lower-contrast surface is the highlight in dark flavors and the editor in Lumen.
  theme.ensureMinSyntaxHighlightingColorContrast(frameContrast, dark ? highlight : background)

  // Starlight may load a separate copy/version of Expressive Code. Pass portable theme data.
  return { name: theme.name, type: theme.type, colors: theme.colors, settings: theme.settings }
}

export function createCodeThemes() {
  return [defaultFlavor, ...flavorNames.filter((flavor) => flavor !== defaultFlavor)].map(
    createCodeTheme,
  )
}

export function flavorThemeSelector(theme: { name: string }): string {
  return `[data-flavor='${theme.name.slice('nightwire-'.length)}']`
}
