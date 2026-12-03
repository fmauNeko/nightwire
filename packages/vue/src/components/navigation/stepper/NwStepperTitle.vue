<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { StepperTitle, useForwardProps, useForwardExpose, type StepperTitleProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { stepper } from '../../../theme/stepper.js'
export interface NwStepperTitleProps extends StepperTitleProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwStepperTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperTitle :ref="forwardRef" v-bind="forwarded" :class="cn(stepper().title(), props.class)"
    ><slot
  /></StepperTitle>
</template>
