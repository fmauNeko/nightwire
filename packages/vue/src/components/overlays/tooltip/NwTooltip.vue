<script setup lang="ts">
import { tooltipSlots } from '../../../theme/tooltip.js'
import {
  TooltipRoot,
  TooltipTrigger,
  TooltipPortal,
  TooltipContent,
  TooltipProvider,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { useNightwireTheme } from '../../../foundations/context.js'
import { panel } from '../../../theme/shared.js'
defineProps<{ readonly text: string; readonly side?: 'top' | 'right' | 'bottom' | 'left' }>()
const theme = useThemeAttrs()
const nightwire = useNightwireTheme()
</script>
<template>
  <component
    :is="nightwire.provided ? 'div' : TooltipProvider"
    :class="nightwire.provided ? tooltipSlots.provider : undefined"
  >
    <TooltipRoot>
      <TooltipTrigger as-child><slot /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          v-bind="theme"
          :side="side"
          :side-offset="6"
          :class="[panel, tooltipSlots.panel]"
          >{{ text }}</TooltipContent
        >
      </TooltipPortal>
    </TooltipRoot>
  </component>
</template>
