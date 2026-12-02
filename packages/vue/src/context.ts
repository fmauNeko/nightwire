import type { AccentName, FlavorName } from '@nightwire/palette'
import { computed, inject } from 'vue'
import type { ComputedRef, InjectionKey } from 'vue'

export type ThemeScope = {
  readonly flavor?: FlavorName
  readonly accent?: AccentName
  readonly provided?: boolean
}
export const themeKey: InjectionKey<ComputedRef<ThemeScope>> = Symbol('Nightwire theme')

export function useNightwireTheme() {
  return inject(
    themeKey,
    computed<ThemeScope>(() => ({})),
  )
}

export function useThemeAttrs() {
  const scope = useNightwireTheme()
  return computed(() => ({
    'data-flavor': scope.value.flavor,
    'data-accent': scope.value.accent,
  }))
}
