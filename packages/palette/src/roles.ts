import type { ColorName } from './palette.ts'

export const semanticRoles = {
  canvas: 'base',
  'canvas-subtle': 'mantle',
  'canvas-sunken': 'crust',
  panel: 'surface0',
  'panel-hover': 'surface1',
  'panel-active': 'surface2',
  fg: 'text',
  'fg-muted': 'subtext1',
  'fg-subtle': 'subtext0',
  'fg-faint': 'overlay2',
  'fg-disabled': 'overlay1',
  line: 'overlay0',
  'line-strong': 'overlay1',
  'line-bright': 'overlay2',
  primary: 'indigo',
  secondary: 'synth',
  tertiary: 'ice',
  info: 'arc',
  success: 'matrix',
  warning: 'volt',
  danger: 'alarm',
  ring: 'indigo',
  link: 'iris',
} as const satisfies Readonly<Record<string, ColorName>>

export type SemanticRole = keyof typeof semanticRoles

type SyntaxRole = {
  readonly color: ColorName
  readonly fontStyle?: 'italic'
  readonly opacity?: number
}

export const syntaxRoles = {
  keyword: { color: 'flux' },
  storage: { color: 'synth' },
  modifier: { color: 'synth' },
  string: { color: 'matrix' },
  number: { color: 'flare' },
  constant: { color: 'flare' },
  boolean: { color: 'alarm' },
  null: { color: 'alarm' },
  function: { color: 'arc' },
  method: { color: 'arc' },
  type: { color: 'volt' },
  class: { color: 'volt' },
  interface: { color: 'volt' },
  enum: { color: 'volt' },
  namespace: { color: 'volt' },
  variable: { color: 'text' },
  parameter: { color: 'iris' },
  property: { color: 'ice' },
  tag: { color: 'synth' },
  attribute: { color: 'circuit' },
  operator: { color: 'circuit' },
  punctuation: { color: 'overlay2' },
  comment: { color: 'overlay2', fontStyle: 'italic' },
  regex: { color: 'circuit' },
  escape: { color: 'synth' },
  decorator: { color: 'synth' },
  'markup-heading': { color: 'indigo' },
  'markup-link': { color: 'iris' },
  inserted: { color: 'matrix' },
  deleted: { color: 'alarm' },
  changed: { color: 'volt' },
  'editor-bg': { color: 'crust' },
  selection: { color: 'indigo', opacity: 0.3 },
  'line-highlight': { color: 'surface0' },
} as const satisfies Readonly<Record<string, SyntaxRole>>

export type SyntaxRoleName = keyof typeof syntaxRoles
