import { extendTailwindMerge, fromTheme } from 'tailwind-merge'
import type { ConfigExtension, DefaultClassGroupIds, DefaultThemeGroupIds } from 'tailwind-merge'

export type NightwireClassGroupIds =
  | 'nw-cut'
  | 'nw-wire'
  | 'nw-grid'
  | 'nw-glow-color'
  | 'nw-scanlines'
  | 'nw-glitch'
  | 'nw-glass'
  | 'nw-text-wire'
export type ClassDictionary = { readonly [className: string]: unknown }
export type ClassValue =
  string | number | bigint | boolean | null | undefined | ClassDictionary | readonly ClassValue[]
export type TwMergeConfig = ConfigExtension<
  DefaultClassGroupIds | NightwireClassGroupIds,
  DefaultThemeGroupIds
>

const roundedGroups = [
  'rounded',
  'rounded-s',
  'rounded-e',
  'rounded-t',
  'rounded-r',
  'rounded-b',
  'rounded-l',
  'rounded-ss',
  'rounded-se',
  'rounded-ee',
  'rounded-es',
  'rounded-tl',
  'rounded-tr',
  'rounded-br',
  'rounded-bl',
] as const
const borderWidthGroups = [
  'border-w',
  'border-w-x',
  'border-w-y',
  'border-w-s',
  'border-w-e',
  'border-w-bs',
  'border-w-be',
  'border-w-t',
  'border-w-r',
  'border-w-b',
  'border-w-l',
] as const
const borderColorGroups = [
  'border-color',
  'border-color-x',
  'border-color-y',
  'border-color-s',
  'border-color-e',
  'border-color-bs',
  'border-color-be',
  'border-color-t',
  'border-color-r',
  'border-color-b',
  'border-color-l',
] as const

export const twMergeConfig: TwMergeConfig = {
  extend: {
    theme: {
      text: ['2xs'],
      radius: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      ease: ['standard', 'out', 'in', 'in-out', 'back'],
      animate: [
        'spin',
        'pulse',
        'glow-pulse',
        'shimmer',
        'glitch',
        'fade-in',
        'fade-out',
        'zoom-in',
        'zoom-out',
        'slide-in-from-top',
        'slide-in-from-bottom',
        'slide-in-from-left',
        'slide-in-from-right',
        'slide-out-to-top',
        'slide-out-to-bottom',
        'slide-out-to-left',
        'slide-out-to-right',
      ],
    },
    classGroups: {
      shadow: ['glow-sm', 'glow-md', 'glow-lg', 'wire-glow'],
      'text-shadow': ['text-glow'],
      'nw-glow-color': [{ glow: [fromTheme('color')], 'text-glow': [fromTheme('color')] }],
      'bg-image': ['bg-wire'],
      'nw-cut': ['cut'],
      'nw-wire': ['wire'],
      'nw-grid': ['grid-bg'],
      'nw-scanlines': ['scanlines'],
      'nw-glitch': ['glitch'],
      'nw-glass': ['glass'],
      'nw-text-wire': ['text-wire'],
    },
    conflictingClassGroups: {
      'nw-cut': [...roundedGroups, ...borderWidthGroups, 'bg-color', 'nw-grid'],
      'nw-wire': [...borderColorGroups, 'nw-grid'],
      'nw-grid': ['nw-cut', 'nw-wire'],
      'nw-glass': ['bg-color', 'backdrop-blur'],
      'nw-text-wire': ['bg-image', 'text-color', 'bg-clip', 'nw-grid'],
      'bg-image': ['nw-grid'],
      'bg-size': ['nw-grid'],
    },
  },
}

const merge = extendTailwindMerge(twMergeConfig)

function join(input: ClassValue): string {
  if (!input) return ''
  if (typeof input === 'string' || typeof input === 'number' || typeof input === 'bigint') {
    return String(input)
  }
  if (typeof input === 'boolean') return ''
  if (Array.isArray(input)) return input.map(join).filter(Boolean).join(' ')
  return Object.entries(input)
    .filter(([, enabled]) => Boolean(enabled))
    .map(([name]) => name)
    .join(' ')
}

export function cn(...inputs: readonly ClassValue[]): string {
  return merge(inputs.map(join))
}
