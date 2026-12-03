<script lang="ts">
import type { NumberFieldInputProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NumberFieldVariants } from '../../../theme/number-field.js'
export interface NwNumberFieldInputProps extends NumberFieldInputProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: NumberFieldVariants['size']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldInput, useForwardProps } from 'reka-ui'
import { inject, normalizeClass } from 'vue'
import { numberFieldInput } from '../../../theme/number-field.js'
import { numberFieldSizeKey } from './context.js'

const props = defineProps<NwNumberFieldInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size'))
const inheritedSize = inject(numberFieldSizeKey, undefined)
</script>
<template>
  <NumberFieldInput
    v-bind="forwarded"
    :class="numberFieldInput({ size: size ?? inheritedSize, class: normalizeClass(props.class) })"
    ><slot
  /></NumberFieldInput>
</template>
