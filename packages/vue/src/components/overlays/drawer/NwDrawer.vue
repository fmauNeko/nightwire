<script setup lang="ts">
import { drawer, drawerSlots } from '../../../theme/drawer.js'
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
import { useThemeAttrs } from '../../../foundations/context.js'
import { buttonStyle } from '../../../theme/button.js'
import { overlay } from '../../../theme/shared.js'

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
      <DrawerViewport :class="drawerSlots.viewport">
        <DrawerContent v-bind="theme" :class="drawer({ side })">
          <div :class="drawerSlots.header">
            <DrawerTitle :class="drawerSlots.title">{{ title }}</DrawerTitle>
            <DrawerDescription :class="drawerSlots.description">{{
              description
            }}</DrawerDescription>
          </div>
          <slot />
          <DrawerClose
            :class="[buttonStyle({ variant: 'outline', intent: 'neutral' }), drawerSlots.close]"
            >{{ closeLabel }}</DrawerClose
          >
        </DrawerContent>
      </DrawerViewport>
    </DrawerPortal>
  </DrawerRoot>
</template>
