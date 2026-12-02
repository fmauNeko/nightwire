<script setup lang="ts">
import {
  DrawerRoot,
  DrawerTrigger,
  DrawerPortal,
  DrawerOverlay,
  DrawerViewport,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from 'reka-ui'
import { tv } from 'tailwind-variants'
import { useThemeAttrs } from './context.js'
import { buttonStyle, overlay } from './theme.js'

withDefaults(
  defineProps<{
    readonly title: string
    readonly description: string
    readonly triggerLabel?: string
    readonly closeLabel?: string
    readonly side?: 'left' | 'right' | 'bottom'
  }>(),
  { closeLabel: 'Close', side: 'right' },
)
const open = defineModel<boolean>('open', { default: false })
const theme = useThemeAttrs()
const direction = { left: 'left', right: 'right', bottom: 'down' } as const
const drawer = tv({
  base: 'pointer-events-auto absolute grid content-start gap-4 overflow-auto border border-line-strong bg-panel p-4 text-fg shadow-lg sm:p-6',
  variants: {
    side: {
      left: 'inset-y-0 left-0 w-full max-w-sm rounded-e-lg',
      right: 'inset-y-0 right-0 w-full max-w-sm rounded-s-lg',
      bottom: 'inset-x-0 bottom-0 max-h-[85dvh] rounded-t-lg',
    },
  },
})
</script>
<template>
  <DrawerRoot v-model:open="open" :swipe-direction="direction[side]">
    <DrawerTrigger
      v-if="$slots.trigger || triggerLabel"
      :class="buttonStyle({ variant: 'outline', intent: 'neutral' })"
    >
      <slot name="trigger">{{ triggerLabel }}</slot>
    </DrawerTrigger>
    <DrawerPortal>
      <DrawerOverlay v-bind="theme" :class="overlay" />
      <DrawerViewport class="pointer-events-none fixed inset-0 z-(--nw-z-modal)">
        <DrawerContent v-bind="theme" :class="drawer({ side })">
          <div class="grid gap-1">
            <DrawerTitle class="font-display text-xl font-semibold">{{ title }}</DrawerTitle>
            <DrawerDescription class="text-sm text-fg-muted">{{ description }}</DrawerDescription>
          </div>
          <slot />
          <DrawerClose
            :class="[buttonStyle({ variant: 'outline', intent: 'neutral' }), 'justify-self-end']"
            >{{ closeLabel }}</DrawerClose
          >
        </DrawerContent>
      </DrawerViewport>
    </DrawerPortal>
  </DrawerRoot>
</template>
