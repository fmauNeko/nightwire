<script setup lang="ts">
import { RefreshCw } from '@lucide/vue'
import { NwButton, NwProvider, NwTooltip, NwTooltipContent, NwTooltipTrigger } from '@nightwire/vue'
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-3">
      <NwTooltip>
        <NwTooltipTrigger as-child>
          <NwButton variant="outline" icon aria-label="Resync routes">
            <RefreshCw aria-hidden="true" />
          </NwButton>
        </NwTooltipTrigger>
        <NwTooltipContent>Resync routes (R)</NwTooltipContent>
      </NwTooltip>
      <NwTooltip>
        <NwTooltipTrigger as-child>
          <NwButton variant="ghost">Traffic replay</NwButton>
        </NwTooltipTrigger>
        <NwTooltipContent side="bottom">Available on capture-enabled relays</NwTooltipContent>
      </NwTooltip>
    </div>
  </NwProvider>
</template>
