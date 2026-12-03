<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToastRoot, useForwardPropsEmits, type ToastRootEmits, type ToastRootProps } from 'reka-ui'
import { toast, type ToastVariants } from '../../../theme/toast.js'
import { cn } from '../../../utils/index.js'

export interface NwToastProps extends ToastRootProps {
  class?: HTMLAttributes['class']
  /** Ink of the intent bar and icon. @default 'primary' */
  intent?: ToastVariants['intent']
  /** `glass` blurs what is behind the card. @default 'solid' */
  variant?: ToastVariants['variant']
}

const props = defineProps<NwToastProps>()
const emits = defineEmits<ToastRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'intent', 'variant'), emits)
const ui = computed(() => toast({ intent: props.intent, variant: props.variant }))
</script>

<template>
  <ToastRoot v-bind="forwarded" :class="cn(ui.root(), props.class)">
    <slot />
  </ToastRoot>
</template>
