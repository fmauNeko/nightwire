<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  useForwardPropsEmits,
  type DialogContentEmits,
  type DialogContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { sheet, type SheetVariants } from '../../../theme/sheet.js'
import { cn } from '../../../utils/index.js'

/** Panel of a sheet: a NwSheet (dialog) docked to a viewport edge. */
export interface NwSheetContentProps extends DialogContentProps {
  class?: HTMLAttributes['class']
  /** Viewport edge the panel docks to. @default 'right' */
  side?: SheetVariants['side']
  /** Render the close button in the top-end corner. @default true */
  showClose?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NwSheetContentProps>(), {
  showClose: true,
  closeLabel: 'Close',
})
const emits = defineEmits<DialogContentEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'side', 'showClose', 'closeLabel'),
  emits,
)
const theme = useThemeAttrs()
const ui = computed(() => sheet({ side: props.side }))
</script>

<template>
  <DialogPortal>
    <DialogOverlay v-bind="theme" :class="ui.overlay()" />
    <DialogContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
      <DialogClose v-if="showClose" :class="ui.close()" :aria-label="closeLabel">
        <X aria-hidden="true" />
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
