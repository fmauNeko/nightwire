<script setup lang="ts">
import { ref } from 'vue'
import {
  NwDrawer,
  NwDrawerBody,
  NwDrawerClose,
  NwDrawerContent,
  NwDrawerDescription,
  NwDrawerFooter,
  NwDrawerHeader,
  NwDrawerTitle,
  NwDrawerTrigger,
  type NwDrawerProps,
} from '../../../src/components/overlays/index.js'

defineProps<{ swipeDirection?: NwDrawerProps['swipeDirection']; showClose?: boolean }>()

const open = ref(false)
</script>

<template>
  <NwDrawer v-model:open="open" :swipe-direction="swipeDirection">
    <NwDrawerTrigger>Open logs</NwDrawerTrigger>
    <NwDrawerContent :show-close="showClose">
      <NwDrawerHeader>
        <NwDrawerTitle>Connection logs</NwDrawerTitle>
        <NwDrawerDescription>3 events in the last hour.</NwDrawerDescription>
      </NwDrawerHeader>
      <NwDrawerBody><p>Handshake completed.</p></NwDrawerBody>
      <NwDrawerFooter>
        <NwDrawerClose>Done</NwDrawerClose>
      </NwDrawerFooter>
    </NwDrawerContent>
  </NwDrawer>
  <output aria-label="Drawer state">{{ open ? 'open' : 'closed' }}</output>
</template>
