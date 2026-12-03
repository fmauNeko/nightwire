<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperDescription,
  useForwardProps,
  useForwardExpose,
  type StepperDescriptionProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { stepper } from '../../../theme/stepper.js'
export interface NwStepperDescriptionProps extends StepperDescriptionProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwStepperDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperDescription
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(stepper().description(), props.class)"
    ><slot
  /></StepperDescription>
</template>
