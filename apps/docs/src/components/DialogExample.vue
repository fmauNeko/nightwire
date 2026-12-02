<script setup lang="ts">
import { NwDialog, NwProvider } from '@nightwire/vue'
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <NwProvider>
    <NwDialog
      v-model:open="open"
      title="Connection details"
      description="This example does not change or save a connection."
      trigger-label="Open dialog"
    >
      <p class="text-fg">Press Escape or use the Close button to return to the guide.</p>
    </NwDialog>
  </NwProvider>
</template>
