<script setup lang="ts">
defineProps<{ readonly title: string; readonly description?: string }>()
</script>
<template>
  <div
    class="grid justify-items-start gap-2 rounded-md border border-dashed border-line-strong bg-canvas-subtle p-4"
  >
    <strong class="font-display text-lg">{{ title }}</strong>
    <p v-if="description" class="text-sm text-fg-muted">{{ description }}</p>
    <slot />
  </div>
</template>
