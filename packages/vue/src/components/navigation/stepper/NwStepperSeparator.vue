<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperSeparator,
  useForwardProps,
  useForwardExpose,
  type StepperSeparatorProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { stepper } from '../../../theme/stepper.js'
export interface NwStepperSeparatorProps extends StepperSeparatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwStepperSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperSeparator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(stepper().separator(), props.class)"
    ><slot
  /></StepperSeparator>
</template>
