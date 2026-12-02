<script setup lang="ts">
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogContent,
  DialogOverlay,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui'
import { useThemeAttrs } from './context.js'
import { buttonStyle, overlay } from './theme.js'

withDefaults(
  defineProps<{
    readonly title: string
    readonly description: string
    readonly triggerLabel?: string
    readonly closeLabel?: string
  }>(),
  { closeLabel: 'Close' },
)
const open = defineModel<boolean>('open', { default: false })
const theme = useThemeAttrs()
</script>
<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger
      v-if="$slots.trigger || triggerLabel"
      :class="buttonStyle({ variant: 'outline', intent: 'neutral' })"
    >
      <slot name="trigger">{{ triggerLabel }}</slot>
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay v-bind="theme" :class="overlay" />
      <DialogContent
        v-bind="theme"
        class="fixed start-1/2 top-1/2 z-(--nw-z-modal) grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-auto rounded-lg border border-line-strong bg-panel p-4 text-fg shadow-lg sm:p-6 rtl:translate-x-1/2"
      >
        <div class="grid gap-1">
          <DialogTitle class="font-display text-xl font-semibold">{{ title }}</DialogTitle>
          <DialogDescription class="text-sm text-fg-muted">{{ description }}</DialogDescription>
        </div>
        <slot />
        <div class="flex flex-wrap justify-end gap-2">
          <slot name="actions" :close="() => (open = false)" />
          <DialogClose :class="buttonStyle({ variant: 'outline', intent: 'neutral' })">{{
            closeLabel
          }}</DialogClose>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
