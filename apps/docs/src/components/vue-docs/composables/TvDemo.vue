<script setup lang="ts">
import { computed, ref } from 'vue'
import { NwButton, NwProvider, NwSwitch, cn, tv } from '@nightwire/vue'

// A recipe for a project-level component, built with the package's configured `tv`.
const nodeStatus = tv({
  base: 'inline-flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-xs [--nw-fill:var(--nw-panel)]',
  variants: {
    status: {
      idle: 'border-line text-fg-muted [--nw-edge:var(--nw-line)]',
      online: 'border-success text-success [--nw-edge:var(--nw-success)]',
      alarm: 'border-danger text-danger [--nw-edge:var(--nw-danger)]',
    },
  },
  defaultVariants: { status: 'idle' },
})

const statuses = ['idle', 'online', 'alarm'] as const
const status = ref<(typeof statuses)[number]>('online')
const cut = ref(false)
// `cut` replaces the recipe's radius and border width; `cn` drops the classes it overrides.
const classes = computed(() => cn(nodeStatus({ status: status.value }), cut.value && 'cut'))
</script>

<template>
  <NwProvider>
    <div class="grid gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <span :class="classes">node hel-01: {{ status }}</span>
        <NwButton
          v-for="item in statuses"
          :key="item"
          size="sm"
          intent="primary"
          :variant="status === item ? 'solid' : 'outline'"
          :aria-pressed="status === item"
          @click="status = item"
        >
          {{ item }}
        </NwButton>
        <NwSwitch v-model="cut" label="Cut corners" size="sm" />
      </div>
      <code class="block font-mono text-xs break-all text-fg-muted">{{ classes }}</code>
    </div>
  </NwProvider>
</template>
