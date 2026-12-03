<script setup lang="ts">
import {
  NwPopover,
  NwPopoverClose,
  NwPopoverContent,
  NwPopoverTrigger,
  type NwPopoverContentProps,
} from '../../../src/components/overlays/index.js'

defineProps<{
  side?: NwPopoverContentProps['side']
  sideOffset?: number
  showClose?: boolean
  arrow?: boolean
}>()
</script>

<template>
  <div style="display: flex; justify-content: center; padding-top: 320px">
    <NwPopover>
      <NwPopoverTrigger>Relay address</NwPopoverTrigger>
      <NwPopoverContent
        :side="side"
        :side-offset="sideOffset"
        :show-close="showClose"
        :arrow="arrow"
        aria-label="Relay address"
      >
        <label>Port <input type="text" name="port" /></label>
        <NwPopoverClose>Done</NwPopoverClose>
      </NwPopoverContent>
    </NwPopover>
  </div>
</template>
