<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToastTitle, useForwardProps, type ToastTitleProps } from 'reka-ui'
import { toast } from '../../../theme/toast.js'
import { cn } from '../../../utils/index.js'

export interface NwToastTitleProps extends ToastTitleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwToastTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <ToastTitle v-bind="forwarded" :class="cn(toast().title(), props.class)">
    <slot />
  </ToastTitle>
</template>
