<script lang="ts">
import type { PinInputInputProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { PinInputVariants } from '../../../theme/pin-input.js'
export interface NwPinInputInputProps extends PinInputInputProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: PinInputVariants['size']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { PinInputInput, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { pinInputInput } from '../../../theme/pin-input.js'

const props = defineProps<NwPinInputInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size'))
</script>
<template>
  <PinInputInput
    v-bind="forwarded"
    :class="pinInputInput({ size, class: normalizeClass(props.class) })"
    ><slot
  /></PinInputInput>
</template>
