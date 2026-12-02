import type { AccentName, FlavorName } from '../types.js'

/** Scope attributes for both providers and their portalled surfaces. */
export function themeScopeAttrs(scope: {
  readonly flavor?: FlavorName | undefined
  readonly accent?: AccentName | undefined
}) {
  return { 'data-flavor': scope.flavor, 'data-accent': scope.accent }
}
