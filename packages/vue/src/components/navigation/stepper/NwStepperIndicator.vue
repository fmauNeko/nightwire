<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperIndicator,
  useForwardProps,
  useForwardExpose,
  type StepperIndicatorProps,
} from 'reka-ui'
import { Check } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { stepper } from '../../../theme/stepper.js'
export interface NwStepperIndicatorProps extends StepperIndicatorProps {
  class?: HTMLAttributes['class']
  /** Announced before the title of a completed step, where the number gives way to a check. */
  completedLabel?: string
}
const props = withDefaults(defineProps<NwStepperIndicatorProps>(), { completedLabel: 'Completed:' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'completedLabel'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperIndicator
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().indicator(), props.class)"
    ><slot v-bind="slotProps"
      ><span :class="stepper().step()">{{ slotProps.step }}</span
      ><Check aria-hidden="true" :class="stepper().done()" /><span :class="stepper().doneLabel()">{{
        completedLabel
      }}</span></slot
    ></StepperIndicator
  >
</template>
