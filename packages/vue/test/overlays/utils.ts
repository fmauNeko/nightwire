import { expect } from 'vitest'
import type { AxeOptions } from '../helpers.js'

/**
 * Reka teleports tooltips, hover cards, menus and toasts to <body>, outside the page landmarks, by
 * design. axe's best-practice region rule audits the landmark structure the consuming app owns, so it
 * is disabled for audits of those open popups only; every other rule still runs.
 */
export const portalledPopupAxe: AxeOptions = { disableRules: ['region'] }

/** Resolves once every CSS animation in the document has finished (enter animations fill both ways). */
export async function animationsSettled(): Promise<void> {
  await expect
    .poll(() => document.getAnimations().every((animation) => animation.playState === 'finished'))
    .toBe(true)
}

/** Rounded bounding box, for geometry assertions that must not depend on subpixels. */
export function box(element: Element): {
  top: number
  right: number
  bottom: number
  left: number
  width: number
} {
  const rect = element.getBoundingClientRect()
  return {
    top: Math.round(rect.top),
    right: Math.round(rect.right),
    bottom: Math.round(rect.bottom),
    left: Math.round(rect.left),
    width: Math.round(rect.width),
  }
}
