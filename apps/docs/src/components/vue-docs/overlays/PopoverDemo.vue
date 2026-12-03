<script setup lang="ts">
import { ref } from 'vue'
import {
  NwButton,
  NwPopover,
  NwPopoverClose,
  NwPopoverContent,
  NwPopoverTrigger,
  NwProvider,
} from '@nightwire/vue'

const pinned = ref(false)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwPopover>
        <NwPopoverTrigger as-child>
          <NwButton variant="outline">Route details</NwButton>
        </NwPopoverTrigger>
        <NwPopoverContent aria-label="Route details" arrow show-close class="grid gap-2">
          <p class="font-display font-semibold">ams-01 to hel-01</p>
          <p class="text-sm text-fg-muted">Four hops, 23 ms round trip, MTU 1500.</p>
          <NwPopoverClose as-child>
            <NwButton size="sm" @click="pinned = true">Pin route</NwButton>
          </NwPopoverClose>
        </NwPopoverContent>
      </NwPopover>
      <output class="text-sm text-fg-muted">{{
        pinned ? 'Route pinned' : 'Route not pinned'
      }}</output>
    </div>
  </NwProvider>
</template>
