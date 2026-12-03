<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToastAction, useForwardProps, type ToastActionProps } from 'reka-ui'
import { toast } from '../../../theme/toast.js'
import { cn } from '../../../utils/index.js'

/** Secondary action of a toast; `alt-text` tells screen-reader users how to reach it. */
export interface NwToastActionProps extends ToastActionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwToastActionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <ToastAction v-bind="forwarded" :class="cn(toast().action(), props.class)">
    <slot />
  </ToastAction>
</template>
