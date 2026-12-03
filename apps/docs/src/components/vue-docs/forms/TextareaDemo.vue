<script setup lang="ts">
import { useId } from 'vue'
import { NwLabel, NwProvider, NwTextarea } from '@nightwire/vue'
const id = useId()
</script>

<template>
  <NwProvider>
    <div class="w-full max-w-sm space-y-2">
      <NwLabel :for="id">Change notes</NwLabel>
      <NwTextarea :id="id" auto-resize placeholder="What changed on this relay?" />
    </div>
  </NwProvider>
</template>
