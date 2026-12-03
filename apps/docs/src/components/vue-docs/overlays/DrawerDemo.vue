<script setup lang="ts">
import {
  NwButton,
  NwDrawer,
  NwDrawerBody,
  NwDrawerClose,
  NwDrawerContent,
  NwDrawerDescription,
  NwDrawerFooter,
  NwDrawerHeader,
  NwDrawerTitle,
  NwDrawerTrigger,
  NwProvider,
} from '@nightwire/vue'
</script>

<template>
  <NwProvider>
    <NwDrawer>
      <NwDrawerTrigger as-child>
        <NwButton variant="outline">Open incident log</NwButton>
      </NwDrawerTrigger>
      <NwDrawerContent show-close>
        <NwDrawerHeader>
          <NwDrawerTitle>Incident log</NwDrawerTitle>
          <NwDrawerDescription
            >Three open incidents. Swipe down or press Escape to close.</NwDrawerDescription
          >
        </NwDrawerHeader>
        <NwDrawerBody>
          <p class="text-fg-muted">
            Packet loss on waw-03, a certificate expiring on hel-01, and a stalled config push.
          </p>
        </NwDrawerBody>
        <NwDrawerFooter>
          <NwDrawerClose as-child>
            <NwButton>Done</NwButton>
          </NwDrawerClose>
        </NwDrawerFooter>
      </NwDrawerContent>
    </NwDrawer>
  </NwProvider>
</template>
