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
import { dialog, type DialogVariants } from '../../../theme/dialog.js'
import { cn } from '../../../utils/index.js'

export interface NwDialogContentProps extends DialogContentProps {
  class?: HTMLAttributes['class']
  /** Width preset: sm 24rem, md 32rem, lg 48rem, xl 64rem, full covers the viewport. @default 'md' */
  size?: DialogVariants['size']
  /** Render the close button in the top-end corner. @default true */
  showClose?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NwDialogContentProps>(), {
  showClose: true,
  closeLabel: 'Close',
})
const emits = defineEmits<DialogContentEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'showClose', 'closeLabel'),
  emits,
)
const theme = useThemeAttrs()
const ui = computed(() => dialog({ size: props.size }))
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
