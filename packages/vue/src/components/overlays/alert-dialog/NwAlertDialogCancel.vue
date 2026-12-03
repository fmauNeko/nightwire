<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogCancel, useForwardProps, type AlertDialogCancelProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog.js'
import { cn } from '../../../utils/index.js'

/** Safe choice: a ghost button that receives focus when the alert dialog opens. */
export interface NwAlertDialogCancelProps extends AlertDialogCancelProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwAlertDialogCancelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <AlertDialogCancel v-bind="forwarded" :class="cn(alertDialog().cancel(), props.class)">
    <slot />
  </AlertDialogCancel>
</template>
