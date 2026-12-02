<script setup lang="ts">
defineProps<{ readonly ordered?: boolean; readonly items?: readonly string[] }>()
</script>
<template>
  <component
    :is="ordered ? 'ol' : 'ul'"
    :class="['grid gap-2 ps-5 marker:text-fg-muted', ordered ? 'list-decimal' : 'list-disc']"
  >
    <slot
      ><li v-for="(item, index) in items" :key="index">{{ item }}</li></slot
    >
  </component>
</template>
