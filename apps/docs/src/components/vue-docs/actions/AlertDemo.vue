<script setup lang="ts">
import { ref } from 'vue'
import { NwAlert, NwAlertDescription, NwAlertTitle, NwButton, NwProvider } from '@nightwire/vue'
const visible = ref(true)
</script>

<template>
  <NwProvider>
    <div class="flex w-full flex-col gap-3">
      <NwAlert v-if="visible" dismissible data-demo-result @dismiss="visible = false">
        <NwAlertTitle>Uplink restored</NwAlertTitle>
        <NwAlertDescription>Traffic is flowing through the north relay again.</NwAlertDescription>
      </NwAlert>
      <NwButton v-else variant="outline" intent="neutral" class="self-start" @click="visible = true"
        >Restore notice</NwButton
      >
      <NwAlert intent="success" variant="outline" title="Certificates renewed" />
      <NwAlert intent="danger" variant="solid" cut>
        <NwAlertTitle>Relay south-2 is down</NwAlertTitle>
        <NwAlertDescription>Requests fail over to south-1.</NwAlertDescription>
      </NwAlert>
    </div>
  </NwProvider>
</template>
