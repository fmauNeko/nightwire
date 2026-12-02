<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverContent, PopoverClose } from 'reka-ui'
import { useThemeAttrs } from './context.js'
import { buttonStyle, panel } from './theme.js'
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
        :class="[panel, 'grid w-64 gap-3 p-4 text-sm']"
      >
        <slot />
        <PopoverClose
          v-if="closeLabel"
          :class="[
            buttonStyle({ variant: 'outline', intent: 'neutral', size: 'sm' }),
            'justify-self-end',
          ]"
          >{{ closeLabel }}</PopoverClose
        >
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
