<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwEmpty, NwList, NwProvider } from '@nightwire/vue'
const keys = ref<string[]>([])
</script>

<template>
  <NwProvider>
    <div class="flex w-full flex-col gap-3">
      <NwEmpty
        v-if="keys.length === 0"
        title="No API keys"
        description="Create a key to let services call the relay."
      >
        <NwButton size="sm" cut @click="keys.push('nw_live_01')">Create key</NwButton>
      </NwEmpty>
      <template v-else>
        <NwList :items="keys" data-demo-result />
        <NwButton size="sm" variant="ghost" intent="neutral" class="self-start" @click="keys = []"
          >Revoke all</NwButton
        >
      </template>
    </div>
  </NwProvider>
</template>
