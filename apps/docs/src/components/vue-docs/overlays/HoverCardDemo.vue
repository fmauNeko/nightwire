<script setup lang="ts">
import { NwHoverCard, NwHoverCardContent, NwHoverCardTrigger, NwProvider } from '@nightwire/vue'
</script>

<template>
  <NwProvider>
    <p class="text-sm text-fg-muted">
      Primary route through
      <NwHoverCard>
        <NwHoverCardTrigger href="#nwhovercard" class="text-link underline underline-offset-4"
          >relay ams-01</NwHoverCardTrigger
        >
        <NwHoverCardContent arrow class="grid gap-1">
          <p class="font-display font-semibold text-fg">ams-01</p>
          <p class="text-sm text-fg-muted">
            Amsterdam edge, eu-west. 1,204 sessions, 38% load, uptime 41 days.
          </p>
        </NwHoverCardContent>
      </NwHoverCard>
    </p>
  </NwProvider>
</template>
