<script lang="ts">
import type { NumberFieldIncrementProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwNumberFieldIncrementProps extends NumberFieldIncrementProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldIncrement, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { numberFieldButton } from '../../../theme/number-field.js'

const props = withDefaults(defineProps<NwNumberFieldIncrementProps>(), { label: 'Increase' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <NumberFieldIncrement
    v-bind="forwarded"
    :aria-label="label"
    :class="numberFieldButton({ class: normalizeClass(props.class) })"
    ><slot><Plus aria-hidden="true" /></slot
  ></NumberFieldIncrement>
</template>
