<script setup lang="ts">
import { NwProvider, NwToaster } from '@nightwire/vue'
import ToastControls from './ToastControls.vue'
</script>

<template>
  <!-- useToast reads the queue of the nearest NwProvider, so it runs in a child component. -->
  <NwProvider>
    <NwToaster />
    <ToastControls />
  </NwProvider>
</template>
