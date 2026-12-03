<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwAppearance } from '../../../types.js'

export interface NwButtonProps extends PrimitiveProps, NwAppearance {
  readonly class?: HTMLAttributes['class']
  /** Square icon-only button; name it with aria-label. */
  readonly icon?: boolean
  /** Fills the width of its container. */
  readonly block?: boolean
  /** Sets aria-busy and disables the button; a spinner covers the label, which stays for assistive tech. */
  readonly loading?: boolean
  readonly disabled?: boolean
  readonly type?: 'button' | 'submit' | 'reset'
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { buttonSlots, buttonStyle } from '../../../theme/button.js'
import { cn } from '../../../utils/cn.js'
import NwSpinner from '../spinner/NwSpinner.vue'

const props = withDefaults(defineProps<NwButtonProps>(), { as: 'button', type: 'button' })
const native = computed(() => props.as === 'button' && !props.asChild)
const inactive = computed(() => props.disabled || props.loading)
const classes = computed(() =>
  cn(
    buttonStyle({
      intent: props.intent,
      variant: props.variant,
      size: props.size,
      cut: props.cut,
      wire: props.wire,
      glow: props.glow,
      icon: props.icon,
      block: props.block,
    }),
    props.class,
  ),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :type="native ? type : undefined"
    :disabled="native && inactive ? true : undefined"
    :aria-disabled="!native && inactive ? true : undefined"
    :aria-busy="loading || undefined"
    :data-disabled="inactive ? '' : undefined"
    :class="classes"
  >
    <slot v-if="asChild" />
    <template v-else>
      <span :class="[buttonSlots.label, loading && buttonSlots.loading]"><slot /></span>
      <span v-if="loading" :class="buttonSlots.spinner"><NwSpinner decorative size="sm" /></span>
    </template>
  </Primitive>
</template>
