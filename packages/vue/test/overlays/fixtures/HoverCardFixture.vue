<script setup lang="ts">
import {
  NwHoverCard,
  NwHoverCardContent,
  NwHoverCardTrigger,
} from '../../../src/components/overlays/index.js'
</script>

<template>
  <div style="padding: 40px">
    <NwHoverCard :open-delay="0" :close-delay="0">
      <NwHoverCardTrigger href="#arc-relay">Arc relay</NwHoverCardTrigger>
      <NwHoverCardContent>Edge node in zone 4, 12 ms average latency.</NwHoverCardContent>
    </NwHoverCard>
    <p style="margin-top: 240px">Away from the card</p>
  </div>
</template>
