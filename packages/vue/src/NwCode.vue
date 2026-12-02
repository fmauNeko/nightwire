<script setup lang="ts">
defineProps<{ readonly block?: boolean }>()
</script>
<template>
  <pre
    v-if="block"
    class="overflow-auto rounded-md border border-line bg-canvas-sunken p-4 text-fg"
    tabindex="0"
  ><code class="font-mono text-sm"><slot /></code></pre>
  <code v-else class="rounded-xs bg-canvas-sunken px-1 font-mono text-sm text-fg break-words"
    ><slot
  /></code>
</template>
