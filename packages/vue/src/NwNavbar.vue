<script setup lang="ts">
withDefaults(defineProps<{ readonly label?: string }>(), { label: 'Main navigation' })
</script>
<template>
  <nav
    :aria-label="label"
    class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line bg-canvas-subtle px-4 py-3"
  >
    <slot name="brand" />
    <div class="flex min-w-0 flex-wrap items-center gap-3"><slot /></div>
    <slot name="actions" />
  </nav>
</template>
