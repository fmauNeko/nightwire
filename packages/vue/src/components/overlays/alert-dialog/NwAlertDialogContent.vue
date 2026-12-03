<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogPortal,
  useForwardPropsEmits,
  type AlertDialogContentEmits,
  type AlertDialogContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { alertDialog, type AlertDialogVariants } from '../../../theme/alert-dialog.js'
import { cn } from '../../../utils/index.js'

export interface NwAlertDialogContentProps extends AlertDialogContentProps {
  class?: HTMLAttributes['class']
  /** Width preset: sm 24rem, md 32rem, lg 48rem. @default 'sm' */
  size?: AlertDialogVariants['size']
  /** Ink of the top hairline, e.g. `danger` for destructive confirmations. @default 'primary' (wire gradient) */
  intent?: AlertDialogVariants['intent']
}

defineOptions({ inheritAttrs: false })

const props = defineProps<NwAlertDialogContentProps>()
const emits = defineEmits<AlertDialogContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'intent'), emits)
const theme = useThemeAttrs()
const ui = computed(() => alertDialog({ size: props.size, intent: props.intent }))
</script>

<template>
  <AlertDialogPortal>
    <AlertDialogOverlay v-bind="theme" :class="ui.overlay()" />
    <AlertDialogContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
    </AlertDialogContent>
  </AlertDialogPortal>
</template>
