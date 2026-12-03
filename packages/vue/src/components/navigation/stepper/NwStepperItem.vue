<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { StepperItem, useForwardProps, useForwardExpose, type StepperItemProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { stepper } from '../../../theme/stepper.js'
export interface NwStepperItemProps extends StepperItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwStepperItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperItem
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().item(), props.class)"
    ><slot v-bind="slotProps"
  /></StepperItem>
</template>
