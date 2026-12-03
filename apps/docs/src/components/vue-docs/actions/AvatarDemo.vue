<script setup lang="ts">
import { ref } from 'vue'
import { NwAvatar, NwAvatarGroup, NwButton, NwProvider } from '@nightwire/vue'
const crew = [
  { name: 'Ada Reyes', status: 'online' },
  { name: 'Kenji Mori', status: 'away' },
  { name: 'Lina Okafor', status: 'busy' },
  { name: 'Theo Brandt', status: 'offline' },
  { name: 'Mira Holm', status: 'online' },
] as const
const expanded = ref(false)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwAvatarGroup :max="expanded ? undefined : 3" label="On-call crew" data-demo-result>
        <NwAvatar
          v-for="person in crew"
          :key="person.name"
          :name="person.name"
          :status="person.status"
        />
      </NwAvatarGroup>
      <NwButton size="sm" variant="ghost" intent="neutral" @click="expanded = !expanded">{{
        expanded ? 'Collapse' : 'Show everyone'
      }}</NwButton>
      <NwAvatar name="Relay bot" fallback="RB" square size="lg" />
    </div>
  </NwProvider>
</template>
