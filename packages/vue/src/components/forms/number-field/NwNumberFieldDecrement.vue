<script lang="ts">
import type { NumberFieldDecrementProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwNumberFieldDecrementProps extends NumberFieldDecrementProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { Minus } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldDecrement, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { numberFieldButton } from '../../../theme/number-field.js'

const props = withDefaults(defineProps<NwNumberFieldDecrementProps>(), { label: 'Decrease' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <NumberFieldDecrement
    v-bind="forwarded"
    :aria-label="label"
    :class="numberFieldButton({ class: normalizeClass(props.class) })"
    ><slot><Minus aria-hidden="true" /></slot
  ></NumberFieldDecrement>
</template>
