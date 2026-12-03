import { tv } from '../utils/tv.js'

export const keyHint = tv({
  slots: {
    base: 'inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-fg-muted',
    keys: 'inline-flex items-center gap-1',
    plus: 'text-xs text-fg-subtle',
    key: '',
  },
  variants: {
    disabled: { true: { base: 'text-fg-disabled', key: 'border-line text-fg-disabled' } },
  },
})
