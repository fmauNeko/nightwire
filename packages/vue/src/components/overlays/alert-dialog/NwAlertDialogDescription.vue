<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogDescription, useForwardProps, type AlertDialogDescriptionProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog.js'
import { cn } from '../../../utils/index.js'

export interface NwAlertDialogDescriptionProps extends AlertDialogDescriptionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwAlertDialogDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <AlertDialogDescription v-bind="forwarded" :class="cn(alertDialog().description(), props.class)">
    <slot />
  </AlertDialogDescription>
</template>
