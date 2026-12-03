<script setup lang="ts">
import {
  NwButton,
  NwHoverCard,
  NwHoverCardContent,
  NwHoverCardTrigger,
  NwPopover,
  NwPopoverAnchor,
  NwPopoverClose,
  NwPopoverContent,
  NwPopoverTrigger,
  NwTooltip,
  NwTooltipContent,
  NwTooltipTrigger,
} from '../../../src/index.js'
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Floating panels</h3>
    <div class="flex flex-wrap items-center gap-3">
      <NwPopover>
        <NwPopoverTrigger as-child>
          <NwButton variant="outline" intent="neutral">Popover</NwButton>
        </NwPopoverTrigger>
        <NwPopoverContent arrow aria-label="Relay address">
          <p class="font-mono">arc.node.example:443</p>
          <NwPopoverClose as-child>
            <NwButton size="sm" variant="ghost" intent="neutral" class="mt-2">Done</NwButton>
          </NwPopoverClose>
        </NwPopoverContent>
      </NwPopover>
      <NwPopover>
        <NwPopoverTrigger as-child>
          <NwButton variant="outline" intent="neutral">Glass popover</NwButton>
        </NwPopoverTrigger>
        <NwPopoverContent variant="glass" size="lg" show-close side="top" aria-label="Relay status">
          <p>Glass panels blur what is behind them. This one opens on top.</p>
        </NwPopoverContent>
      </NwPopover>
      <NwPopover>
        <NwPopoverAnchor as-child>
          <span class="rounded-sm border border-dashed border-line-strong px-3 py-1 text-sm">
            Anchor
          </span>
        </NwPopoverAnchor>
        <NwPopoverTrigger as-child>
          <NwButton variant="ghost" intent="neutral">Anchored popover</NwButton>
        </NwPopoverTrigger>
        <NwPopoverContent size="sm" arrow aria-label="Anchored popover">
          Positioned against the anchor, not the trigger.
        </NwPopoverContent>
      </NwPopover>
      <NwHoverCard :open-delay="200">
        <NwHoverCardTrigger href="#overlays" class="text-link underline underline-offset-3">
          Arc relay
        </NwHoverCardTrigger>
        <NwHoverCardContent arrow>
          <p class="font-semibold">Arc relay</p>
          <p class="text-sm text-fg-muted">Edge node in zone 4, 12 ms average latency.</p>
        </NwHoverCardContent>
      </NwHoverCard>
      <NwTooltip>
        <NwTooltipTrigger as-child>
          <NwButton variant="outline" intent="neutral">Tooltip</NwButton>
        </NwTooltipTrigger>
        <NwTooltipContent>Sync mirrors (S)</NwTooltipContent>
      </NwTooltip>
      <NwTooltip>
        <NwTooltipTrigger as-child>
          <NwButton variant="ghost" intent="neutral">Tooltip below</NwButton>
        </NwTooltipTrigger>
        <NwTooltipContent side="bottom" :arrow="false"
          >No arrow, below the trigger</NwTooltipContent
        >
      </NwTooltip>
    </div>
  </div>
</template>
