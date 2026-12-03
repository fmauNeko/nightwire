export type { AccentName, FlavorName } from '@nyxwire/palette'
export type { ClassValue } from '@nyxwire/tailwind/merge'
export type { VariantProps } from 'tailwind-variants'

export type NwIntent =
  'primary' | 'secondary' | 'tertiary' | 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type NwVariant = 'solid' | 'soft' | 'outline' | 'ghost' | 'link'
export type NwSize = 'xs' | 'sm' | 'md' | 'lg'
export type NwGlow = 'sm' | 'md' | 'lg'
export interface NwAppearance {
  readonly intent?: NwIntent
  readonly variant?: NwVariant
  readonly size?: NwSize
  readonly cut?: boolean
  readonly wire?: boolean
  readonly glow?: NwGlow
}

export interface NwOption {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface NwColumn<Row> {
  readonly key: string
  readonly label: string
  readonly cell: (row: Row) => string | number
  readonly sortable?: boolean
  readonly compare?: (left: Row, right: Row) => number
}

export interface NwSort {
  readonly key: string
  readonly direction: 'ascending' | 'descending'
}

/** The user can choose a flavor or follow the system scheme. */
export type FlavorPreference = 'auto' | import('@nyxwire/palette').FlavorName
export type LightFlavorName = 'lumen'
export type DarkFlavorName = Exclude<import('@nyxwire/palette').FlavorName, LightFlavorName>
export type ThemeName = 'dark' | 'light'
