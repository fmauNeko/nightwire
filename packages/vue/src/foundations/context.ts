import type { AccentName, FlavorName } from '@nyxwire/palette'
import { computed, inject } from 'vue'
import type { ComputedRef, InjectionKey } from 'vue'
import { themeScopeAttrs } from '../theme/provider.js'

export type ThemeScope = {
  readonly flavor?: FlavorName
  readonly accent?: AccentName
  readonly provided?: boolean
}
export const themeKey: InjectionKey<ComputedRef<ThemeScope>> = Symbol('Nyxwire theme')

export function useNyxwireTheme() {
  return inject(
    themeKey,
    computed<ThemeScope>(() => ({})),
  )
}

export function useThemeAttrs() {
  const scope = useNyxwireTheme()
  return computed(() => themeScopeAttrs(scope.value))
}
