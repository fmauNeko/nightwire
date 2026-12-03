<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogAction, useForwardProps, type AlertDialogActionProps } from 'reka-ui'
import { alertDialog, type AlertDialogVariants } from '../../../theme/alert-dialog.js'
import { cn } from '../../../utils/index.js'

/** Confirming action: a solid button that closes the alert dialog after its click handler runs. */
export interface NwAlertDialogActionProps extends AlertDialogActionProps {
  class?: HTMLAttributes['class']
  /** Button ink, e.g. `danger` for destructive confirmations. @default 'primary' */
  intent?: AlertDialogVariants['intent']
}

const props = defineProps<NwAlertDialogActionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'intent'))
const ui = computed(() => alertDialog({ intent: props.intent }))
</script>

<template>
  <AlertDialogAction v-bind="forwarded" :class="cn(ui.action(), props.class)">
    <slot />
  </AlertDialogAction>
</template>
