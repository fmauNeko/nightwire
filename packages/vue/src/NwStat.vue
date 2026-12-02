<script setup lang="ts">
defineProps<{ readonly label: string; readonly value: string | number; readonly detail?: string }>()
</script>
<template>
  <dl class="grid gap-1">
    <dt class="text-sm font-medium text-fg-muted">{{ label }}</dt>
    <dd class="font-display text-xl font-semibold tabular-nums">{{ value }}</dd>
    <dd v-if="detail" class="text-sm text-fg-muted">{{ detail }}</dd>
  </dl>
</template>
