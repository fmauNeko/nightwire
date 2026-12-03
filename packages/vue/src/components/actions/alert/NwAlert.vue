<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { NwAppearance } from '../../../types.js'

export interface NwAlertProps extends NwAppearance {
  readonly class?: HTMLAttributes['class']
  /** Shortcut for an NwAlertTitle before the default slot. */
  readonly title?: string
  /** Forces role="alert"; danger and warning alerts use it already. */
  readonly urgent?: boolean
  /** Hides the leading intent icon. */
  readonly hideIcon?: boolean
  /** Shows a dismiss button that emits `dismiss`. */
  readonly dismissible?: boolean
  readonly dismissLabel?: string
}
</script>

<script setup lang="ts">
import { CircleAlert, CircleCheck, Info, TriangleAlert, X, Zap } from '@lucide/vue'
import { type Component, computed } from 'vue'
import { alert } from '../../../theme/alert.js'
import { surfaceStyle } from '../../../theme/shared.js'
import type { NwIntent } from '../../../types.js'
import { cn } from '../../../utils/cn.js'
import NwAlertTitle from './NwAlertTitle.vue'

const props = withDefaults(defineProps<NwAlertProps>(), {
  intent: 'info',
  variant: 'soft',
  dismissLabel: 'Dismiss',
})
defineEmits<{ dismiss: [] }>()
const icons = {
  primary: Zap,
  secondary: Zap,
  tertiary: Zap,
  neutral: Info,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
} as const satisfies Record<NwIntent, Component>
const role = computed(() =>
  props.urgent || props.intent === 'danger' || props.intent === 'warning' ? 'alert' : 'status',
)
const ui = computed(() => alert({ variant: props.variant }))
const classes = computed(() =>
  cn(
    ui.value.base(),
    surfaceStyle({
      intent: props.intent,
      variant: props.variant,
      size: props.size,
      cut: props.cut,
      wire: props.wire,
      glow: props.glow,
    }),
    props.class,
  ),
)
</script>

<template>
  <div
    :role="role"
    :data-variant="variant"
    :data-intent="intent"
    data-slot="alert"
    :class="classes"
  >
    <slot name="icon">
      <component :is="icons[intent]" v-if="!hideIcon" :class="ui.icon()" aria-hidden="true" />
    </slot>
    <div :class="ui.content()">
      <NwAlertTitle v-if="title">{{ title }}</NwAlertTitle>
      <slot />
    </div>
    <slot name="actions" />
    <button
      v-if="dismissible"
      type="button"
      :class="ui.dismiss()"
      :aria-label="dismissLabel"
      @click="$emit('dismiss')"
    >
      <X aria-hidden="true" />
    </button>
  </div>
</template>
