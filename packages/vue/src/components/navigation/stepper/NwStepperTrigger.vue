<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperTrigger,
  useForwardProps,
  useForwardExpose,
  type StepperTriggerProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { stepper } from '../../../theme/stepper.js'
export interface NwStepperTriggerProps extends StepperTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwStepperTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <!-- Reka labels the trigger by the title only; the visible content (indicator + title) names it instead. -->
  <StepperTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-labelledby="undefined"
    :class="cn(stepper().trigger(), props.class)"
    ><slot
  /></StepperTrigger>
</template>
