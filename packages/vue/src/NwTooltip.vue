<script setup lang="ts">
import {
  TooltipRoot,
  TooltipTrigger,
  TooltipPortal,
  TooltipContent,
  TooltipProvider,
} from 'reka-ui'
import { useThemeAttrs } from './context.js'
import { useNightwireTheme } from './context.js'
import { panel } from './theme.js'
defineProps<{ readonly text: string; readonly side?: 'top' | 'right' | 'bottom' | 'left' }>()
const theme = useThemeAttrs()
const nightwire = useNightwireTheme()
</script>
<template>
  <component
    :is="nightwire.provided ? 'div' : TooltipProvider"
    :class="nightwire.provided ? 'contents' : undefined"
  >
    <TooltipRoot>
      <TooltipTrigger as-child><slot /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          v-bind="theme"
          :side="side"
          :side-offset="6"
          :class="[panel, 'z-(--nw-z-tooltip) px-2 py-1 text-sm']"
          >{{ text }}</TooltipContent
        >
      </TooltipPortal>
    </TooltipRoot>
  </component>
</template>
