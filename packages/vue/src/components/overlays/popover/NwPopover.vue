<script setup lang="ts">
import { popoverSlots } from '../../../theme/popover.js'
import { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverContent, PopoverClose } from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { buttonStyle } from '../../../theme/button.js'
import { panel } from '../../../theme/shared.js'
defineProps<{
  readonly label: string
  readonly closeLabel?: string
  readonly side?: 'top' | 'right' | 'bottom' | 'left'
}>()
const open = defineModel<boolean>('open', { default: false })
const theme = useThemeAttrs()
</script>
<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger :class="buttonStyle({ variant: 'outline', intent: 'neutral' })"
      ><slot name="trigger">{{ label }}</slot></PopoverTrigger
    >
    <PopoverPortal>
      <PopoverContent
        v-bind="theme"
        :aria-label="label"
        :side="side"
        :side-offset="4"
        :class="[panel, popoverSlots.panel]"
      >
        <slot />
        <PopoverClose
          v-if="closeLabel"
          :class="[
            buttonStyle({ variant: 'outline', intent: 'neutral', size: 'sm' }),
            popoverSlots.close,
          ]"
          >{{ closeLabel }}</PopoverClose
        >
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
