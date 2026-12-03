<script setup lang="ts">
import { NwProvider, NwToaster } from '@nyxwire/vue'
import ToastQueue from './ToastQueue.vue'
</script>

<template>
  <NwProvider>
    <NwToaster position="top-right" />
    <ToastQueue />
  </NwProvider>
</template>
