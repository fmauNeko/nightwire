<script setup lang="ts">
import { dialogSlots } from '../../../theme/dialog.js'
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
import { useThemeAttrs } from '../../../foundations/context.js'
import { buttonStyle } from '../../../theme/button.js'
import { overlay } from '../../../theme/shared.js'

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
      <DialogContent v-bind="theme" :class="dialogSlots.content">
        <div :class="dialogSlots.header">
          <DialogTitle :class="dialogSlots.title">{{ title }}</DialogTitle>
          <DialogDescription :class="dialogSlots.description">{{ description }}</DialogDescription>
        </div>
        <slot />
        <div :class="dialogSlots.footer">
          <slot name="actions" :close="() => (open = false)" />
          <DialogClose :class="buttonStyle({ variant: 'outline', intent: 'neutral' })">{{
            closeLabel
          }}</DialogClose>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
