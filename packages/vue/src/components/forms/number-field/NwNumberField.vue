<script lang="ts">
import type { NumberFieldRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NumberFieldVariants } from '../../../theme/number-field.js'
export interface NwNumberFieldProps extends NumberFieldRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: NumberFieldVariants['size']
  /** Accessible name of the group and of its default input. */
  readonly label?: string
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldRoot, useForwardPropsEmits, type NumberFieldRootEmits } from 'reka-ui'
import { normalizeClass, provide, toRef } from 'vue'
import { numberField } from '../../../theme/number-field.js'
import { numberFieldSizeKey } from './context.js'
import NwNumberFieldDecrement from './NwNumberFieldDecrement.vue'
import NwNumberFieldIncrement from './NwNumberFieldIncrement.vue'
import NwNumberFieldInput from './NwNumberFieldInput.vue'

const props = withDefaults(defineProps<NwNumberFieldProps>(), { label: 'Value' })
const emit = defineEmits<NumberFieldRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'label', 'invalid'),
  emit,
)
provide(numberFieldSizeKey, toRef(props, 'size'))
</script>
<template>
  <NumberFieldRoot
    v-slot="scope"
    v-bind="forwarded"
    :aria-label="label"
    :class="numberField({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
      ><NwNumberFieldDecrement /><NwNumberFieldInput
        :aria-label="label"
        :aria-invalid="invalid || undefined" /><NwNumberFieldIncrement /></slot
  ></NumberFieldRoot>
</template>
