<script setup lang="ts">
// Island root: one NwProvider around the route form and the toaster that shows its result.
import { NwProvider, NwToaster } from '@nightwire/vue'
import RouteForm from './RouteForm.vue'
</script>

<template>
  <NwProvider>
    <RouteForm />
    <NwToaster />
  </NwProvider>
</template>
